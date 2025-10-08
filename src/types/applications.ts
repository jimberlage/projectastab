export interface Application {
  company: string;
  date: string;
  id: string;
  jobTitle: string;
  status: string;
}

const sortColumns = ["company", "date", "jobTitle", "status"] as const;

export type SortColumn = (typeof sortColumns)[number];

const sortDirections = ["asc", "desc"] as const;

export type SortDirection = (typeof sortDirections)[number];

export interface GetApplicationsRequest {
  sortColumn: SortColumn | null;
  sortDirection: SortDirection;
  page: number;
  perPage: number;
}

export interface GetApplicationsResponse {
  applications: Application[];
  next: string | null;
  total: number;
}
