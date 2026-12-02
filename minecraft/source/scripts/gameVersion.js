// Package version is the single source for the compiled diagnostic version.
export function displayGameVersion(version){
 return String(version||'unknown').replace('-patch.','.');
}
