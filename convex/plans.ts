import { internalMutation, mutation, query } from "./_generated/server";
import { v } from "convex/values";

const workoutPlanValidator = v.object({
  schedule: v.array(v.string()),
  exercises: v.array(
    v.object({
      day: v.string(),
      routines: v.array(
        v.object({
          name: v.string(),
          sets: v.number(),
          reps: v.number(),
        })
      ),
    })
  ),
});

const dietPlanValidator = v.object({
  dailyCalories: v.number(),
  meals: v.array(
    v.object({
      name: v.string(),
      foods: v.array(v.string()),
    })
  ),
});

export const createPlan = internalMutation({
  args: {
    userId: v.string(),
    name: v.string(),
    workoutPlan: workoutPlanValidator,
    dietPlan: dietPlanValidator,
    isActive: v.boolean(),
  },
  handler: async (ctx, args) => {
    const activePlans = await ctx.db
      .query("plans")
      .withIndex("by_user_id", (q) => q.eq("userId", args.userId))
      .filter((q) => q.eq(q.field("isActive"), true))
      .collect();

    for (const plan of activePlans) {
      await ctx.db.patch(plan._id, { isActive: false });
    }

    const planId = await ctx.db.insert("plans", args);

    return planId;
  },
});

export const deletePlan = mutation({
  args: { planId: v.id("plans") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    const plan = await ctx.db.get(args.planId);
    if (!plan || plan.userId !== identity.subject) {
      throw new Error("Plan not found");
    }

    await ctx.db.delete(args.planId);

    if (plan.isActive) {
      const remainingPlans = await ctx.db
        .query("plans")
        .withIndex("by_user_id", (q) => q.eq("userId", identity.subject))
        .order("desc")
        .collect();

      if (remainingPlans[0]) {
        await ctx.db.patch(remainingPlans[0]._id, { isActive: true });
      }
    }
  },
});

export const getUserPlans = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return [];
    }

    return await ctx.db
      .query("plans")
      .withIndex("by_user_id", (q) => q.eq("userId", identity.subject))
      .order("desc")
      .collect();
  },
});

export const seedDemoPlan = internalMutation({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    const existingPlans = await ctx.db
      .query("plans")
      .withIndex("by_user_id", (q) => q.eq("userId", args.userId))
      .collect();

    if (existingPlans.length > 0) {
      return existingPlans[0]._id;
    }

    return await ctx.db.insert("plans", {
      userId: args.userId,
      name: "Demo Strength Plan",
      isActive: true,
      workoutPlan: {
        schedule: ["Monday", "Wednesday", "Friday"],
        exercises: [
          {
            day: "Monday",
            routines: [
              { name: "Goblet Squat", sets: 3, reps: 10 },
              { name: "Push-Up", sets: 3, reps: 12 },
              { name: "Bent-Over Row", sets: 3, reps: 10 },
            ],
          },
          {
            day: "Wednesday",
            routines: [
              { name: "Romanian Deadlift", sets: 3, reps: 10 },
              { name: "Shoulder Press", sets: 3, reps: 10 },
              { name: "Plank", sets: 3, reps: 30 },
            ],
          },
          {
            day: "Friday",
            routines: [
              { name: "Walking Lunge", sets: 3, reps: 10 },
              { name: "Lat Pulldown", sets: 3, reps: 12 },
              { name: "Bike Intervals", sets: 1, reps: 1 },
            ],
          },
        ],
      },
      dietPlan: {
        dailyCalories: 2200,
        meals: [
          {
            name: "Breakfast",
            foods: ["Greek yogurt with berries", "Whole grain toast", "Black coffee"],
          },
          {
            name: "Lunch",
            foods: ["Grilled chicken bowl", "Brown rice", "Mixed vegetables"],
          },
          {
            name: "Dinner",
            foods: ["Baked salmon", "Roasted potatoes", "Side salad"],
          },
          {
            name: "Snacks",
            foods: ["Apple with almond butter", "Protein shake"],
          },
        ],
      },
    });
  },
});
