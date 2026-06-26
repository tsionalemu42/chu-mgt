import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import env from "./config/env.js";

// Routes
import authRoutes from "./routes/authRoutes.js";
import churchRoutes from "./routes/churchRoutes.js";
import ministryRoutes from "./routes/ministryRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import sermonRoutes from "./routes/sermonRoutes.js";
import prayerRoutes from "./routes/prayerRoutes.js";
import announcementRoutes from "./routes/announcementRoutes.js";
import fundraisingDonationRoutes from "./routes/fundraisingDonationRoutes.js";
import fundraisingRoutes from "./routes/fundraisingRoutes.js";
import fundraisingCampaignRoutes from "./routes/fundraisingCampaignRoutes.js";
import contributorRoutes from "./routes/fundraisingContributorRoutes.js";
//import financeRoutes from "./routes/financeRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import memberRoutes from "./routes/memberRoutes.js";
import budgetRoutes from "./routes/budgetRoutes.js";
import revenueRoutes from "./routes/revenueRoutes.js";
import expenseRoutes from "./routes/expenseRoutes.js";
import financeRoutes from "./routes/financeRoutes.js";
import roleRoutes from "./routes/roleRoutes.js";

// Error Middleware
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

const app = express();

/* =======================
   GLOBAL MIDDLEWARE
======================= */
app.use(cors());
app.use(express.json());

/* =======================
   API ROUTES
======================= */
app.use("/api/auth", authRoutes);
app.use("/api/church", churchRoutes);
app.use("/api/ministries", ministryRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/sermons", sermonRoutes);
app.use("/api/prayers", prayerRoutes);
app.use("/api/announcements", announcementRoutes);
app.use("/api/fundraising/campaigns", fundraisingCampaignRoutes);
app.use("/api/fundraising/donations",fundraisingDonationRoutes);
app.use("/api/fundraising/contributors", contributorRoutes);
app.use("/api/fundraising", fundraisingRoutes);
//app.use("/api/finance", financeRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/members", memberRoutes);
app.use("/api/budgets", budgetRoutes);
app.use("/api/revenues", revenueRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/finance", financeRoutes);
app.use("/api/roles", roleRoutes);

/* =======================
   TEST ROUTE
======================= */
app.get("/", (req, res) => {
  res.send("Church Management Backend Running 🚀");
});

/* =======================
   ERROR HANDLING
======================= */
app.use(notFound);
app.use(errorHandler);

/* =======================
   DATABASE & SERVER
======================= */
connectDB();

app.listen(env.PORT, () => {
  console.log(`🚀 Server running on port ${env.PORT}`);
});
