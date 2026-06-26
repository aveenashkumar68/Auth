/**
 * Babel configuration for Expo + NativeWind v4.
 *
 * Key setup:
 * - jsxImportSource: "nativewind" — enables className prop on all RN components
 * - "nativewind/babel" preset — transforms Tailwind classes to RN styles at compile time
 */
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
  };
};
