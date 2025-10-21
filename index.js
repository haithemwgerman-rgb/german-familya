import { Client, GatewayIntentBits, PermissionsBitField, ChannelType } from "discord.js";
import dotenv from "dotenv";
dotenv.config();

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers, GatewayIntentBits.GuildMessages],
});

client.once("ready", async () => {
  console.log(`✅ Logged in as ${client.user.tag}`);

  // جلب السيرفر
  const guild = client.guilds.cache.get(process.env.GUILD_ID);
  if (!guild) {
    console.error("❌ السيرفر غير موجود أو البوت مش داخله.");
    return;
  }
  console.log(`✅ تم العثور على السيرفر: ${guild.name}`);

  // ⚠️ حذف كل الرومات والرتب القديمة (ما عدا @everyone)
  console.log("🧹 جاري حذف كل الرومات والرتب القديمة...");
  await Promise.all(guild.channels.cache.map(ch => ch.delete().catch(() => {})));
  await Promise.all(guild.roles.cache.filter(r => r.name !== "@everyone").map(r => r.delete().catch(() => {})));

  console.log("✅ تم الحذف بنجاح.");

  // 🎭 إنشاء الرتب
  console.log("🧱 جاري إنشاء الرتب...");
  const rolesData = [
    { name: "Founder", color: "#e74c3c", permissions: [PermissionsBitField.Flags.Administrator] },
    { name: "Vice Founder", color: "#e67e22", permissions: [PermissionsBitField.Flags.ManageGuild] },
    { name: "Manager", color: "#9b59b6", permissions: [PermissionsBitField.Flags.ManageRoles] },
    { name: "Senior Admin", color: "#2980b9", permissions: [PermissionsBitField.Flags.ManageChannels] },
    { name: "Admin", color: "#27ae60", permissions: [PermissionsBitField.Flags.KickMembers] },
    { name: "Moderator+", color: "#f1c40f", permissions: [PermissionsBitField.Flags.ModerateMembers] },
    { name: "Moderator", color: "#f39c12", permissions: [PermissionsBitField.Flags.MuteMembers] },
    { name: "Helper+", color: "#2ecc71" },
    { name: "Helper", color: "#58d68d" },
    { name: "Trial Staff", color: "#bdc3c7" },
    { name: "Bot Manager", color: "#34495e" },
    { name: "German Family Member", color: "#95a5a6" },
    // 👨‍👩‍👧‍👦 رتب شكلية
    { name: "الجد", color: "#6e2c00" },
    { name: "الجدة", color: "#935116" },
    { name: "الأب", color: "#2c3e50" },
    { name: "الأم", color: "#ffb6c1" },
    { name: "الخال", color: "#8e44ad" },
    { name: "الخالة", color: "#be90d4" },
    { name: "العم", color: "#d35400" },
    { name: "العمة", color: "#a04000" },
    { name: "الأخ الكبير", color: "#5dade2" },
    { name: "الأخ الأوسط", color: "#58d68d" },
    { name: "الأخ الصغير", color: "#bb8fce" },
    { name: "الابن الكبير", color: "#2874a6" },
    { name: "الابن الأوسط", color: "#45b39d" },
    { name: "الابن الصغير", color: "#a569bd" },
    { name: "German Baby", color: "#f8f9f9" },
  ];

  const createdRoles = {};
  for (const data of rolesData) {
    const role = await guild.roles.create({ name: data.name, color: data.color, permissions: data.permissions || [] });
    createdRoles[data.name] = role;
    console.log(`✅ تم إنشاء رتبة: ${data.name}`);
  }

  // 🏰 إنشاء الأقسام والرومات
  console.log("🏗️ جاري إنشاء الرومات...");

  const categories = {
    "👑 الإدارة العليا": [
      "📜│إعلانات-الإدارة",
      "🧠│نقاشات-الإدارة",
      "🧾│سجلات-الترقيات",
      "🚨│بلاغات-وملاحظات",
    ],
    "💼 التنظيم والإشراف": [
      "🧩│مهام-الإداريين",
      "📊│تقييمات-النشاط",
      "📁│ارشيف-المخالفات",
    ],
    "👨‍👩‍👧‍👦 العائلة الرسمية": [
      "🏡│قوانين-العائلة",
      "📰│أخبار-العائلة",
      "💬│شات-العائلة",
      "🎉│الفعاليات-والاحتفالات",
      "🧭│اقتراحاتكم",
    ],
    "🧾 التسجيل والتفعيل": [
      "🧾│تفعيل-العضوية",
      "📋│طلبات-الانضمام",
      "📢│إعلان-القبول",
    ],
    "😎 الترفيه": [
      "🤣│النكت-والفرفشة",
      "📸│صوركم-الأسطورية",
      "🎵│ميوزك-بوت",
      "🎮│ألعاب-وتحديات",
    ],
    "🔊 الصوتيات": [
      "🎤│جلسة-العائلة",
      "🗣️│اجتماع-الادارة",
      "🎧│سهرات-وترفيه",
    ],
    "💎 VIP": [
      "💎│الملف-الملكي",
      "👑│مكتب-المؤسس",
    ],
  };

  for (const [categoryName, channels] of Object.entries(categories)) {
    const category = await guild.channels.create({ name: categoryName, type: ChannelType.GuildCategory });
    for (const channelName of channels) {
      await guild.channels.create({
        name: channelName,
        type: ChannelType.GuildText,
        parent: category.id,
      });
    }
  }

  console.log("✅ تم إنشاء كل الرتب والرومات بنجاح!");
});

client.login(process.env.TOKEN);
