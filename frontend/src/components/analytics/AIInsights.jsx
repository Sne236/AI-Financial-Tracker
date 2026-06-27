import React, { useEffect } from "react";
import { useInsightStore } from "../../store/useInsightStore";
import {
  Brain,
  Wallet,
  Target,
  TrendingUp,
  Lightbulb,
} from "lucide-react";

const AIInsights = () => {

  const {
    insights,
    fetchInsights,
    loading,
  } = useInsightStore();

  useEffect(() => {
    fetchInsights();
  }, []);

  if (loading) {
    return (
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          Loading AI Insights...
        </div>
      </div>
    );
  }

  if (!insights) return null;

return (

<div className="card bg-base-100 shadow-xl mt-6">

  <div className="card-body">

    <div className="flex items-center gap-3 mb-5">
      <Brain className="text-primary" size={28}/>
      <h2 className="text-2xl font-bold">
        AI Financial Insights
      </h2>
    </div>

    <div className="grid grid-cols-2 gap-4">

      <div className="rounded-xl border p-4">
        <p className="text-xs text-gray-500">
          Highest Spending
        </p>

        <h3 className="font-bold text-lg mt-1">
           {insights.highestCategory?.[0]}
        </h3>

        <p className="text-primary font-semibold">
          ₹{insights.highestCategory?.[1]?.toLocaleString()}
        </p>
      </div>

      <div className="rounded-xl border p-4">
        <p className="text-xs text-gray-500">
          Saving Rate
        </p>

        <h3 className="font-bold text-2xl text-success mt-1">
          {insights.savingRate}%
        </h3>
      </div>

    </div>

    {insights.goal && (

      <div className="mt-5">

        <div className="flex justify-between mb-2">

          <span className="font-semibold">
            🎯 {insights.goal.name}
          </span>

          <span>
            {insights.goal.progress}%
          </span>

        </div>

        <progress
          className="progress progress-primary"
          value={insights.goal.progress}
          max="100"
        />

      </div>

    )}

    <div className="bg-base-200 rounded-xl p-4 mt-5">

      <div className="flex gap-3">

        <Lightbulb className="text-warning"/>

        <div>

          <p className="font-semibold">
            AI Recommendation
          </p>

          <p className="text-sm mt-1">
            {insights.recommendation}
          </p>

        </div>

      </div>

    </div>

  </div>

</div>

);

};

export default AIInsights;