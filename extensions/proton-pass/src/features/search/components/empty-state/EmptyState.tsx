import { List } from "@raycast/api";

type EmptyStateProps = {
  searchText: string;
};

export function EmptyState({ searchText }: EmptyStateProps) {
  return (
    <List.EmptyView
      title={searchText ? "No matching items" : "No items found"}
      description={searchText ? "Try a different search term" : "Check pass-cli login and vault access"}
    />
  );
}
