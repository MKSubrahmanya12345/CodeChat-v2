import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    // The captured "idea" state
    idea: {
      name: String,
      tagline: String,
      userTypes: [String],
      coreAction: String,
      useRealTime: Boolean,
      useUploads: Boolean,
    },
    // Deterministic parameters derived by AI
    parameters: {
      models: [mongoose.Schema.Types.Mixed],
      routes: [mongoose.Schema.Types.Mixed],
      pages: [mongoose.Schema.Types.Mixed],
      components: [mongoose.Schema.Types.Mixed],
      stores: [mongoose.Schema.Types.Mixed],
    },
    currentPhase: {
      type: Number,
      default: 1, // 1: Idea, 2: Models, 3: Routes, 4: Frontend, 5: Generate
    },
    localPath: {
      type: String,
    },
  },
  { timestamps: true }
);

const Project = mongoose.model("Project", projectSchema);

export default Project;
