import { useState } from "react";
import { checkAuth } from "#/routes/-functions/check-auth.functions";

export function AuthCheck() {
	const [result, setResult] = useState("");

	async function handleCheck() {
		try {
			const { userId } = await checkAuth();

			setResult(`認証成功: ユーザーID ${userId}`);
		} catch (error) {
			setResult(
				error instanceof Response && error.status === 401
					? "未ログインまたはセッション失効"
					: "認証確認に失敗しました",
			);
		}
	}

	return (
		<div className="mt-4 text-center">
			<button
				type="button"
				className="rounded border border-stone-400 px-3 py-2"
				onClick={handleCheck}
			>
				認証必須の処理をテスト
			</button>
			<p role="status">{result}</p>
		</div>
	);
}
