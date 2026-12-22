import mongoose, { Schema } from "mongoose";

const TelemetrySchema = new Schema({
  deviceId: String,
  ldr: Number,
  switch1: Boolean,
  switch2: Boolean,
  leds: [Boolean],
  buzzer: Boolean,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.models.Telemetry ||
  mongoose.model("Telemetry", TelemetrySchema);
