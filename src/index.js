import { definePlugin } from "@opencalw/plugin-sdk";

export const gmailPlugin = definePlugin({
  id: "gmail",
  name: "Gmail",
  version: "0.1.0",
  scopes: ["gmail.read", "gmail.send"],
  tools: [
    {
      name: "listEmails",
      description: "List mock inbox emails",
      async run() {
        return [
          { from: "team@example.com", subject: "Sprint update" },
          { from: "alerts@example.com", subject: "Build passed" }
        ];
      }
    }
  ]
});
