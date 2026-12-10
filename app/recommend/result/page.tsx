import { ResultLoadingView } from "@features/results/ResultStateViews";
import RecommendResultWidget from "@widgets/concierge/RecommendResultWidget";
import { Suspense } from "react";

export default function RecommendResultPage() {
	return (
		<Suspense
			fallback={
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8">
					<ResultLoadingView />
				</div>
			}
		>
			<RecommendResultWidget />
		</Suspense>
	);
}
