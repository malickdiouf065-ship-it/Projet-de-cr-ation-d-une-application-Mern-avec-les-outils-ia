import { Schema, model, type InferSchemaType } from "mongoose";

const taskSchema = new Schema(
  {
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, trim: true, maxlength: 2000, default: "" },
    status: { type: String, enum: ["todo", "in_progress", "done"], default: "todo" },
    dueDate: { type: Date, required: true },
  },
  { timestamps: true },
);

export type TaskDocument = InferSchemaType<typeof taskSchema>;
export const Task = model<TaskDocument>("Task", taskSchema);
