import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_appshell/")({
	component: App,
});

function App() {
	return <div>Hello World</div>;
}
