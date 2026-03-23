import React from "react";
import { Plus, History, Layers } from "lucide-react";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 md:px-8">
      <div className="text-center md:text-left mb-16 space-y-4">
        <h1 className="text-5xl font-extrabold tracking-tight md:text-6xl text-primary font-mono lowercase">
           Architect. <span className="text-base-content italic opacity-50">& Execute.</span>
        </h1>
        <p className="max-w-2xl text-lg opacity-70">
          Building MERN applications with a deterministic, style-locked architecture. 
          Step into the wizard to execute your next idea.
        </p>
        <Link to="/wizard" className="btn btn-primary btn-lg rounded-xl shadow-xl hover:shadow-primary/20 transform transition active:scale-95 group">
            <Plus className="group-hover:rotate-90 transition-transform duration-300" /> Start Final Project Build
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card bg-base-200 border border-base-300 shadow-sm p-8 rounded-3xl hover:border-primary/50 transition duration-500">
                <History className="size-10 text-secondary mb-4 opacity-50" />
                <h3 className="text-2xl font-bold mb-2">Continue Progress</h3>
                <p className="opacity-60 mb-6">Return to your previous architectural steps and history.</p>
                <div className="italic text-sm opacity-40">No projects to continue yet.</div>
            </div>

            <div className="card bg-base-200 border border-base-300 shadow-sm p-8 rounded-3xl hover:border-primary/50 transition duration-500">
                <Layers className="size-10 text-accent mb-4 opacity-50" />
                <h3 className="text-2xl font-bold mb-2">Style Blueprint</h3>
                <p className="opacity-60 mb-6 font-mono text-xs uppercase">Reference: burakorkmez/fullstack-chat-app</p>
                <div className="badge badge-outline badge-lg opacity-60">Locked System v1.0</div>
            </div>
      </div>
    </div>
  );
};

export default HomePage;
