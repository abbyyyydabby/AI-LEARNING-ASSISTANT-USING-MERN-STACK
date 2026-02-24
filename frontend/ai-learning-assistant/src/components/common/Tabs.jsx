import React from "react";

const Tabs = ({ tabs, activeTab, setActiveTab }) => {
  return (
    <div className="w-full">
      <div className="relative border-b-2 border-slate-100">
        <nav className="flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`relative pb-4 px-6 text-sm font-semibold transition-all duration-200 ${
                activeTab === tab.name
                  ? "text-emerald-600"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <span>{tab.label}</span>

              {activeTab === tab.name && (
                <div className="absolute left-0 bottom-0 w-full h-0.5 bg-emerald-600 rounded-full" />
              )}

              {activeTab === tab.name && (
                <div className="absolute inset-x-0 -bottom-2 h-2 bg-emerald-50 rounded-full" />
              )}
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-8">
  {tabs.map((tab) => {
    if (tab.name === activeTab) {
      return (
        <div key={tab.name}>
          {tab.content}
        </div>
      );
    }
    return null;
  })}
</div>
    </div>
  );
};

export default Tabs;