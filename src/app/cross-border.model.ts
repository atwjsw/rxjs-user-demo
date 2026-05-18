export type CrossBorderApiStatus =
  | 'pending'
  | 'transport-error'
  | 'success';

export interface CrossBorderEligibility {
  userCode: string;
  hasAuthority: boolean;
}

export interface CrossBorderState {
  crossBorderEligibility: CrossBorderEligibility | null;
  status: CrossBorderApiStatus;
}

export type EligibilityUiStatus =
  | 'pending'
  | 'eligible'
  | 'not-eligible'
  | 'record-not-found'
  | 'transport-error';

export type Country = 'US' | 'Canada';

export interface City {
  name: string;
  country: Country;
}