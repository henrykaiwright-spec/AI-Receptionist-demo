module.exports = {
  functions: [
    {
      name: "checkInventory",
      say: "Let me check our inventory right now.",
      description: "Check the inventory of airpods, airpods pro or airpods max.",
      parameters: {
        type: "object",
        properties: {
          product: {
            type: "string",
            enum: ["airpods", "airpods pro", "airpods max"],
            description: "The product to check inventory for"
          }
        },
        required: ["product"]
      }
    }
  ]
};