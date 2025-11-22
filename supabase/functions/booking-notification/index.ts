// Supabase Edge Function: Booking Notification
// Deploy: npx supabase functions deploy booking-notification

import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { booking_id } = await req.json()
    
    if (!booking_id) {
      throw new Error('booking_id is required')
    }

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? ''
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    
    const supabase = createClient(supabaseUrl, supabaseServiceKey)
    
    // Fetch booking details with service information
    const { data: booking, error: bookingError } = await supabase
      .from('bookings')
      .select(`
        *,
        services (
          name,
          price
        )
      `)
      .eq('id', booking_id)
      .single()
    
    if (bookingError || !booking) {
      throw new Error(`Booking not found: ${bookingError?.message}`)
    }

    // Format booking date
    const bookingDate = new Date(booking.booking_date)
    const formattedDate = bookingDate.toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })

    // Prepare notification message
    const message = `
🔔 Booking Baru - Barber BOZQ

Nama: ${booking.customer_name}
Telepon: ${booking.phone}
Email: ${booking.email || '-'}
Layanan: ${booking.services.name}
Harga: Rp ${booking.services.price.toLocaleString('id-ID')}
Tanggal: ${formattedDate}
Catatan: ${booking.notes || '-'}

Status: ${booking.status}
    `.trim()

    console.log('Booking notification:', message)

    // TODO: Send notification via your preferred method:
    // 1. WhatsApp API (e.g., Twilio, WhatsApp Business API)
    // 2. SMS (e.g., Twilio, Nexmo)
    // 3. Email (e.g., SendGrid, Resend)
    // 4. Telegram Bot API
    
    // Example: Send email using Resend
    // const emailResponse = await fetch('https://api.resend.com/emails', {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${Deno.env.get('RESEND_API_KEY')}`,
    //     'Content-Type': 'application/json'
    //   },
    //   body: JSON.stringify({
    //     from: 'bookings@barberbozq.com',
    //     to: 'owner@barberbozq.com',
    //     subject: 'Booking Baru - Barber BOZQ',
    //     text: message
    //   })
    // })

    // Update booking status to 'confirmed' (optional)
    // await supabase
    //   .from('bookings')
    //   .update({ status: 'confirmed' })
    //   .eq('id', booking_id)

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Notification sent successfully',
        booking: {
          id: booking.id,
          customer_name: booking.customer_name,
          service: booking.services.name,
          booking_date: formattedDate
        }
      }),
      { 
        headers: { 
          ...corsHeaders,
          'Content-Type': 'application/json' 
        } 
      }
    )
  } catch (error) {
    console.error('Error in booking-notification:', error)
    
    return new Response(
      JSON.stringify({ 
        success: false,
        error: error.message 
      }),
      { 
        status: 400, 
        headers: { 
          ...corsHeaders,
          'Content-Type': 'application/json' 
        } 
      }
    )
  }
})
