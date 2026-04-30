export interface Profile {
  id: string
  email: string
  phone: string
  full_name: string
  role: 'sender' | 'driver'
  created_at: string
}

export interface Driver {
  id: string
  user_id: string
  vehicle_make: string
  vehicle_model: string
  vehicle_color: string
  vehicle_year: string
  license_plate: string
  verification_status: 'pending' | 'verified' | 'rejected'
  stripe_account_id: string | null
  stripe_identity_session_id: string | null
  rejection_reason: string | null
  created_at: string
  profiles?: Profile
}

export interface DriverDocument {
  id: string
  driver_id: string
  doc_type: 'license' | 'id_card' | 'insurance' | 'vehicle_photo'
  storage_url: string
  verification_status: 'pending' | 'verified' | 'rejected'
  created_at: string
}

export interface Order {
  id: string
  sender_id: string
  driver_id: string | null
  from_address: string
  to_address: string
  status: 'pending' | 'active' | 'completed' | 'cancelled'
  amount_gel: number
  stripe_payment_intent_id: string | null
  created_at: string
  sender?: Profile
  driver?: Profile
}

export interface Withdrawal {
  id: string
  driver_id: string
  amount: number
  status: 'processing' | 'completed' | 'failed'
  stripe_payout_id: string | null
  bank_name: string | null
  account_number: string | null
  created_at: string
  driver?: Profile
}

export interface DashboardStats {
  totalUsers: number
  totalDrivers: number
  pendingVerifications: number
  activeOrders: number
  totalRevenue: number
  pendingWithdrawals: number
}

export interface SenderWithStats extends Profile {
  totalOrders: number
  totalSpent: number
}
