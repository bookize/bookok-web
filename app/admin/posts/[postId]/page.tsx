import PostDetailScreen from "@widgets/admin/PostDetailScreen";

export default async function Page({
	params,
}: {
	params: Promise<{ postId: string }>;
}) {
	return <PostDetailScreen postId={Number((await params).postId)} />;
}
