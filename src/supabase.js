// Supabase Client Configuration
// Uncomment and use this when backend integration is needed

/*
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials not found. Backend features will be disabled.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// API Functions

// Fetch services from database
export async function fetchServices() {
  try {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .eq('is_active', true)
      .order('display_order')
    
    if (error) throw error
    return data
  } catch (error) {
    console.error('Error fetching services:', error)
    throw error
  }
}

// Fetch approved reviews
export async function fetchReviews(limit = 10) {
  try {
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .eq('is_approved', true)
      .order('created_at', { ascending: false })
      .limit(limit)
    
    if (error) throw error
    return data
  } catch (error) {
    console.error('Error fetching reviews:', error)
    throw error
  }
}

// Fetch gallery images
export async function fetchGallery() {
  try {
    const { data, error } = await supabase
      .from('gallery')
      .select('*')
      .order('display_order')
    
    if (error) throw error
    return data
  } catch (error) {
    console.error('Error fetching gallery:', error)
    throw error
  }
}

// Create new booking
export async function createBooking(bookingData) {
  try {
    const { data, error } = await supabase
      .from('bookings')
      .insert([{
        customer_name: bookingData.customer_name,
        phone: bookingData.phone,
        email: bookingData.email || null,
        service_id: bookingData.service_id,
        booking_date: bookingData.booking_date,
        notes: bookingData.notes || null,
        status: 'pending'
      }])
      .select()
    
    if (error) throw error
    
    // Trigger notification edge function
    if (data && data[0]) {
      try {
        await supabase.functions.invoke('booking-notification', {
          body: { booking_id: data[0].id }
        })
      } catch (notifError) {
        console.error('Error sending notification:', notifError)
        // Don't throw - booking was successful even if notification failed
      }
    }
    
    return data[0]
  } catch (error) {
    console.error('Error creating booking:', error)
    throw error
  }
}

// Submit new review (requires approval)
export async function submitReview(reviewData) {
  try {
    const { data, error } = await supabase
      .from('reviews')
      .insert([{
        author: reviewData.author,
        rating: reviewData.rating,
        text: reviewData.text,
        is_approved: false // Requires admin approval
      }])
      .select()
    
    if (error) throw error
    return data[0]
  } catch (error) {
    console.error('Error submitting review:', error)
    throw error
  }
}

// Fetch working hours
export async function fetchWorkingHours() {
  try {
    const { data, error } = await supabase
      .from('working_hours')
      .select('*')
      .order('day_of_week')
    
    if (error) throw error
    return data
  } catch (error) {
    console.error('Error fetching working hours:', error)
    throw error
  }
}

// Fetch active staff
export async function fetchStaff() {
  try {
    const { data, error } = await supabase
      .from('staff')
      .select('*')
      .eq('is_active', true)
    
    if (error) throw error
    return data
  } catch (error) {
    console.error('Error fetching staff:', error)
    throw error
  }
}

// Subscribe to real-time updates (optional)
export function subscribeToReviews(callback) {
  return supabase
    .channel('reviews-channel')
    .on('postgres_changes', {
      event: 'INSERT',
      schema: 'public',
      table: 'reviews',
      filter: 'is_approved=eq.true'
    }, callback)
    .subscribe()
}

export function subscribeToServices(callback) {
  return supabase
    .channel('services-channel')
    .on('postgres_changes', {
      event: '*',
      schema: 'public',
      table: 'services'
    }, callback)
    .subscribe()
}
*/

// For now, export a message indicating backend is not yet configured
export const backendStatus = {
  enabled: false,
  message: 'Backend integration not configured. Using static data.'
}

export default backendStatus
