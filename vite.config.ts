import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import TanStackRouterVite from "@tanstack/router-plugin/vite";

const createAppRouterPlugin = (packagePath: string) => TanStackRouterVite({
    routesDirectory: `${packagePath}/src/routes`,
    generatedRouteTree: `${packagePath}/src/routeTree.gen.ts`,
    target: "react",
    autoCodeSplitting: true,
    routeFileIgnorePrefix: "-",
    quoteStyle: "double",
    semicolons: true,
    customScaffolding: {
        routeTemplate: [
            '%%tsrImports%%',
            'import type { ReactNode } from "react";\n\n',
            'const Root = (): ReactNode => "Hello %%tsrPath%%!";\n\n',
            '%%tsrExportStart%%{\n component: Root\n }%%tsrExportEnd%%'
        ].join("\n"),
    },
});

export default defineConfig({
    plugins: [
        createAppRouterPlugin("./core"),
        createAppRouterPlugin("./apps/app1"),
        createAppRouterPlugin("./apps/app2"),
        react(),
        tsconfigPaths(),
    ],
    build: {
        sourcemap: true,
        rollupOptions: {
            // @see https://github.com/vitejs/vite/issues/15012
            onwarn(warning, defaultHandler) {
                if (warning.code === 'SOURCEMAP_ERROR') {
                    return;
                }

                defaultHandler(warning)
            },
        },
    },
    server: {
        port: 3010,
    },
});
