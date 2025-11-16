export interface Activity {
  type: 'stake' | 'transfer' | 'reputation' | 'connection'
  description: string
  amount?: number
  timestamp: string
}

export interface Contact {
  id: string
  name: string
  username: string
  address: string
  type: 'person' | 'company'
}

export interface ReputationData {
  transactions: number
  social: number
  skills: number
  governance: number
}