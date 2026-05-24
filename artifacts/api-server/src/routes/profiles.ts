import { Router, type IRouter } from "express";
import { eq, desc } from "drizzle-orm";
import { db, profilesTable, userRolesTable } from "@workspace/db";
import { requireAuth } from "../middlewares/requireAuth";

const router: IRouter = Router();

async function isAdmin(clerkUserId: string): Promise<boolean> {
  const roles = await db
    .select()
    .from(userRolesTable)
    .where(eq(userRolesTable.clerkUserId, clerkUserId));
  return roles.some((r) => r.role === "admin");
}

async function ensureProfile(clerkUserId: string): Promise<typeof profilesTable.$inferSelect | null> {
  const existing = await db
    .select()
    .from(profilesTable)
    .where(eq(profilesTable.clerkUserId, clerkUserId))
    .limit(1);
  return existing[0] ?? null;
}

// GET /api/profiles/me
router.get("/profiles/me", requireAuth, async (req, res, next): Promise<void> => {
  try {
    // @ts-ignore
    const clerkUserId: string = req.clerkUserId;
    const profile = await ensureProfile(clerkUserId);
    if (!profile) {
      res.status(404).json({ error: "Profile not found" });
      return;
    }
    const admin = await isAdmin(clerkUserId);
    res.json({ ...profile, isAdmin: admin });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/profiles/me/payment-request
router.patch("/profiles/me/payment-request", requireAuth, async (req, res, next): Promise<void> => {
  try {
    // @ts-ignore
    const clerkUserId: string = req.clerkUserId;
    const { paymentNote } = req.body;
    if (!paymentNote || typeof paymentNote !== "string") {
      res.status(400).json({ error: "paymentNote is required" });
      return;
    }
    const profile = await ensureProfile(clerkUserId);
    if (!profile) {
      res.status(404).json({ error: "Profile not found" });
      return;
    }
    const [updated] = await db
      .update(profilesTable)
      .set({
        paymentNote: paymentNote.slice(0, 500),
        paymentRequestedAt: new Date(),
      })
      .where(eq(profilesTable.clerkUserId, clerkUserId))
      .returning();
    const admin = await isAdmin(clerkUserId);
    res.json({ ...updated, isAdmin: admin });
  } catch (err) {
    next(err);
  }
});

// GET /api/profiles (admin only)
router.get("/profiles", requireAuth, async (req, res, next): Promise<void> => {
  try {
    // @ts-ignore
    const clerkUserId: string = req.clerkUserId;
    const admin = await isAdmin(clerkUserId);
    if (!admin) {
      res.status(403).json({ error: "Forbidden" });
      return;
    }
    const { status } = req.query as { status?: string };
    let profiles;
    if (status && status !== "all") {
      profiles = await db
        .select()
        .from(profilesTable)
        .where(eq(profilesTable.status, status))
        .orderBy(desc(profilesTable.createdAt));
    } else {
      profiles = await db
        .select()
        .from(profilesTable)
        .orderBy(desc(profilesTable.createdAt));
    }
    res.json(profiles.map((p) => ({ ...p, isAdmin: false })));
  } catch (err) {
    next(err);
  }
});

// PATCH /api/profiles/:userId/status (admin only)
router.patch("/profiles/:userId/status", requireAuth, async (req, res, next): Promise<void> => {
  try {
    // @ts-ignore
    const clerkUserId: string = req.clerkUserId;
    const admin = await isAdmin(clerkUserId);
    if (!admin) {
      res.status(403).json({ error: "Forbidden" });
      return;
    }
    const rawId = Array.isArray(req.params.userId) ? req.params.userId[0] : req.params.userId;
    const { status } = req.body;
    if (!["pending", "approved", "rejected"].includes(status)) {
      res.status(400).json({ error: "Invalid status" });
      return;
    }
    const [updated] = await db
      .update(profilesTable)
      .set({ status })
      .where(eq(profilesTable.clerkUserId, rawId))
      .returning();
    if (!updated) {
      res.status(404).json({ error: "Profile not found" });
      return;
    }
    res.json({ ...updated, isAdmin: false });
  } catch (err) {
    next(err);
  }
});

// POST /api/profiles (create profile on signup — JIT provisioning after Clerk sign-in)
router.post("/profiles", requireAuth, async (req, res, next): Promise<void> => {
  try {
    // @ts-ignore
    const clerkUserId: string = req.clerkUserId;
    const { fullName, email, dateOfBirth, phone } = req.body;
    if (!fullName || !email) {
      res.status(400).json({ error: "fullName and email are required" });
      return;
    }
    const existing = await ensureProfile(clerkUserId);
    if (existing) {
      const admin = await isAdmin(clerkUserId);
      res.json({ ...existing, isAdmin: admin });
      return;
    }
    const [profile] = await db
      .insert(profilesTable)
      .values({
        id: clerkUserId,
        clerkUserId,
        fullName,
        email,
        dateOfBirth: dateOfBirth || null,
        phone: phone || null,
        status: "pending",
      })
      .returning();
    res.status(201).json({ ...profile, isAdmin: false });
  } catch (err) {
    next(err);
  }
});

export default router;
