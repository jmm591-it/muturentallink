import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
const markerIcon = new L.Icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
})

function PropertyMap({ properties }) {
  const pins = properties.filter((p) => p.gps_lat && p.gps_lng)
  const center = pins.length ? [pins[0].gps_lat, pins[0].gps_lng] : [-1.2921, 36.8219]
  return (
    <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 20px 20px' }}>
      <div style={{ borderRadius: '18px', overflow: 'hidden', border: '1px solid #DCE4EC', boxShadow: '0 6px 18px rgba(13,27,42,0.07)' }}>
        <MapContainer center={center} zoom={6} style={{ height: '420px', width: '100%' }} scrollWheelZoom={false}>
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {pins.map((p) => (
            <Marker key={p.id} position={[p.gps_lat, p.gps_lng]} icon={markerIcon}>
              <Popup>
                <div style={{ fontWeight: 800, marginBottom: '2px' }}>{p.title}</div>
                <div style={{ color: '#66758A', fontSize: '13px' }}>{p.town}, {p.county}</div>
                <div style={{ color: '#0F8F83', fontWeight: 800, marginTop: '4px' }}>
                  KSh {p.rent ? p.rent.toLocaleString() : '—'}/mo
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  )
}

function LocationPicker({ lat, lng, onPick }) {
  function ClickHandler() {
    useMapEvents({
      click(e) {
        onPick(e.latlng.lat, e.latlng.lng)
      }
    })
    return null
  }
  const center = (lat && lng) ? [lat, lng] : [-1.2921, 36.8219]
  return (
    <div style={{ width: '100%', borderRadius: '10px', overflow: 'hidden', border: '1px solid #DCE4EC', marginTop: '6px' }}>
      <MapContainer center={center} zoom={6} style={{ height: '260px', width: '100%' }} scrollWheelZoom={false}>
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ClickHandler />
        {lat && lng && <Marker position={[lat, lng]} icon={markerIcon} />}
      </MapContainer>
    </div>
  )
}
function Logo() {
  return (
    <svg viewBox="0 0 120 100" style={{ width: '44px', height: '38px' }} aria-label="MutuRentalLink">
      <path d="M8 80V18l30 28 22-26 18 18V13h23c14 0 22 7 22 19 0 10-6 17-16 20l22 28H88L65 50 41 79H26V49L8 80z" fill="#0D1B2A" />
      <path d="M55 53l17-18 15 16-7 7-8-9-10 11z" fill="#14B8A6" />
      <path d="M88 13h13c14 0 22 7 22 19 0 10-6 17-16 20l22 28h-21L86 50c9-1 15-6 15-13 0-6-4-10-13-10z" fill="#14B8A6" />
    </svg>
  )
}
const COUNTIES = ["Baringo","Bomet","Bungoma","Busia","Elgeyo-Marakwet","Embu","Garissa","Homa Bay","Isiolo","Kajiado","Kakamega","Kericho","Kiambu","Kilifi","Kirinyaga","Kisii","Kisumu","Kitui","Kwale","Laikipia","Lamu","Machakos","Makueni","Mandera","Marsabit","Meru","Migori","Mombasa","Murang'a","Nairobi","Nakuru","Nandi","Narok","Nyamira","Nyandarua","Nyeri","Samburu","Siaya","Taita-Taveta","Tana River","Tharaka-Nithi","Trans Nzoia","Turkana","Uasin Gishu","Vihiga","Wajir","West Pokot"]
const AMENITIES = ['Parking', 'Water', 'Borehole', 'Backup Generator', 'Fibre Internet', 'Security', 'CCTV', 'Gym', 'Swimming Pool', 'Furnished', 'Balcony', 'Lift', 'Garden', 'Solar Water']
function App() {
  const [properties, setProperties] = useState([])
  const [countyFilter, setCountyFilter] = useState('')
const [maxRent, setMaxRent] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [newTitle, setNewTitle] = useState('')
  const [newCounty, setNewCounty] = useState('')
  const [newTown, setNewTown] = useState('')
  const [newRent, setNewRent] = useState('')
  const [newArea, setNewArea] = useState('')
    const [newLat, setNewLat] = useState(null)
      const [viewMode, setViewMode] = useState('list')
        const [neighborhood, setNeighborhood] = useState(null)
  const [newLng, setNewLng] = useState(null)
  const [newAmenities, setNewAmenities] = useState([])
  const [user, setUser] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showLogin, setShowLogin] = useState(false)
  const [authMode, setAuthMode] = useState('in')
  const [newName, setNewName] = useState('')
  const [newPhone, setNewPhone] = useState('')
  const [newRole, setNewRole] = useState('tenant')
  const [showDashboard, setShowDashboard] = useState(false)
  const [dashSection, setDashSection] = useState('overview')
  const [showHowItWorks, setShowHowItWorks] = useState(false)
  const [reportProperty, setReportProperty] = useState(null)
  const [ratings, setRatings] = useState({})
  const [keyword, setKeyword] = useState('')
  const [townFilter, setTownFilter] = useState('')
  const [minBeds, setMinBeds] = useState('')
  const [amenityFilters, setAmenityFilters] = useState([])
  const [reviewRating, setReviewRating] = useState({})
  const [reviewComment, setReviewComment] = useState({})
  
  const [allUsers, setAllUsers] = useState([])
  const [profile, setProfile] = useState(null)
  useEffect(() => {
    async function loadProperties() {
      let query = supabase.from('properties').select().eq('listing_status', 'approved')
      if (countyFilter) {
        query = query.eq('county', countyFilter)
      }
      
      if (typeFilter) {
        query = query.eq('ptype', typeFilter)
      }
      if (maxRent) {
        query = query.lte('rent', Number(maxRent))
      }
      if (townFilter) {
        query = query.ilike('town', '%' + townFilter + '%')
      }
      if (minBeds) {
        query = query.gte('bedrooms', Number(minBeds))
      }
      if (keyword) {
        query = query.or('title.ilike.%' + keyword + '%,description.ilike.%' + keyword + '%')
      }
      amenityFilters.forEach((a) => {
        query = query.ilike('amenities', '%' + a + '%')
      })
      const { data, error } = await query
      if (error) {
        console.log('Error:', error)
      } else {
        setProperties(computeRisk(data))
      }
    }
    loadProperties()
    loadRatings()
  }, [countyFilter, typeFilter, maxRent, townFilter, minBeds, keyword, amenityFilters])
  useEffect(() => {
    if (showDashboard && isAdmin) loadUsers()
  }, [showDashboard])
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    return () => listener.subscription.unsubscribe()
  }, [])
  useEffect(() => {
    if (user) loadProfile(user.email)
    else setProfile(null)
  }, [user])
    useEffect(() => {
    if (reportProperty) loadNeighborhood(reportProperty.county, reportProperty.town)
    else setNeighborhood(null)
  }, [reportProperty])
  useEffect(() => {
    if (profile && profile.role === 'tenant') { loadMyApps(); loadFavs(); loadMyLeases(); loadPayments() }
  }, [profile])
  
  useEffect(() => {
    if (profile && profile.role === 'landlord') { loadMyListings(); loadAppsReceived(); loadPaymentsReceived(); loadLandlordLeases() }
  }, [profile])
useEffect(() => {
    if (profile) loadMessages()
  }, [profile])
  async function signUp() {
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) { alert('Sign up failed: ' + error.message); return }
    // also save profile info into the users table
    const { error: profileError } = await supabase.from('users').insert({
      name: newName,
      email: email,
      phone: newPhone,
      role: newRole
    })
    if (profileError) console.log('Profile save error:', profileError)
    alert('Account created! You can now sign in.')
    setShowLogin(false)
  }
  async function loadProfile(email) {
    const { data, error } = await supabase.from('users').select().eq('email', email).single()
    if (error) { console.log('Profile lookup error:', error); setProfile(null); return }
    setProfile(data)
  }
  const [pendingProps, setPendingProps] = useState([])
const [stats, setStats] = useState({ users: 0, listings: 0, pending: 0 })
const [countyData, setCountyData] = useState([])
const [fraudList, setFraudList] = useState([])
  async function loadNeighborhood(county, town) {
    if (!county || !town) { setNeighborhood(null); return }
    const { data, error } = await supabase.from('neighborhoods').select().eq('county', county).eq('town', town).maybeSingle()
    if (error) { console.log('Neighborhood lookup error:', error); setNeighborhood(null); return }
    setNeighborhood(data)
  }
async function loadRatings() {
    const { data, error } = await supabase.from('reviews').select('property_id, rating')
    if (error) { console.log('Ratings load error:', error); return }
    const byProp = {}
    data.forEach((r) => { if (!byProp[r.property_id]) byProp[r.property_id] = []; byProp[r.property_id].push(r.rating) })
    const avgs = {}
    Object.keys(byProp).forEach((pid) => {
      const arr = byProp[pid]
      avgs[pid] = (arr.reduce((a, b) => a + b, 0) / arr.length)
    })
    setRatings(avgs)
  }
function computeRisk(list) {
    const phoneCounts = {}
    list.forEach((p) => { if (p.contact_phone) phoneCounts[p.contact_phone] = (phoneCounts[p.contact_phone] || 0) + 1 })
    const countyRents = {}
    list.forEach((p) => { if (!countyRents[p.county]) countyRents[p.county] = []; countyRents[p.county].push(p.rent) })
    return list.map((p) => {
      let score = 0
      if (!p.ownership_verified) score += 30
      if (!p.gps_lat) score += 10
      if (p.contact_phone && phoneCounts[p.contact_phone] > 1) score += 30
      const rents = countyRents[p.county] || []
      const avg = rents.reduce((a, b) => a + b, 0) / (rents.length || 1)
      if (avg > 0 && p.rent < avg * 0.4) score += 30
      return { ...p, score: Math.min(100, score) }
    })
  }
  async function loadFraud() {
    const { data, error } = await supabase.from('properties').select()
    if (error) { console.log('Fraud load error:', error); return }
    const phoneCounts = {}
    data.forEach((p) => { if (p.contact_phone) phoneCounts[p.contact_phone] = (phoneCounts[p.contact_phone] || 0) + 1 })
    const countyRents = {}
    data.forEach((p) => { if (!countyRents[p.county]) countyRents[p.county] = []; countyRents[p.county].push(p.rent) })
    const scored = data.map((p) => {
      let score = 0
      const reasons = []
      if (!p.ownership_verified) { score += 30; reasons.push('Ownership not verified') }
      if (!p.gps_lat) { score += 10; reasons.push('No GPS location') }
      if (p.contact_phone && phoneCounts[p.contact_phone] > 1) { score += 30; reasons.push('Phone reused on other listings') }
      const rents = countyRents[p.county] || []
      const avg = rents.reduce((a, b) => a + b, 0) / (rents.length || 1)
      if (avg > 0 && p.rent < avg * 0.4) { score += 30; reasons.push('Rent far below county average') }
      const band = score >= 60 ? 'high' : score >= 30 ? 'medium' : 'low'
      return { ...p, score: Math.min(100, score), band, reasons }
    })
    scored.sort((a, b) => b.score - a.score)
    setFraudList(scored)
  }
  async function loadAnalytics() {
    const { data, error } = await supabase.from('properties').select('county').eq('listing_status', 'approved')
    if (error) { console.log('Analytics error:', error); return }
    const counts = {}
    data.forEach((p) => { counts[p.county] = (counts[p.county] || 0) + 1 })
    const chartData = Object.keys(counts).map((c) => ({ county: c, count: counts[c] }))
    setCountyData(chartData)
  }
  async function loadStats() {
    const { count: userCount } = await supabase.from('users').select('*', { count: 'exact', head: true })
    const { count: listingCount } = await supabase.from('properties').select('*', { count: 'exact', head: true }).eq('listing_status', 'approved')
    const { count: pendingCount } = await supabase.from('properties').select('*', { count: 'exact', head: true }).eq('listing_status', 'pending')
    setStats({ users: userCount || 0, listings: listingCount || 0, pending: pendingCount || 0 })
  }
  async function loadPending() {
    const { data, error } = await supabase.from('properties').select().eq('listing_status', 'pending')
    if (error) { console.log('Load pending error:', error); return }
    setPendingProps(data)
  }

  async function decideProperty(id, decision) {
    const { error } = await supabase.from('properties').update({ listing_status: decision }).eq('id', id)
    if (error) { alert('Update failed: ' + error.message); return }
    loadPending()
  }
async function loadUsers() {
    const { data, error } = await supabase.from('users').select()
    if (error) { console.log('Load users error:', error); return }
    setAllUsers(data)
  }

  async function verifyUser(id) {
    const { error } = await supabase.from('users').update({ id_verified: true }).eq('id', id)
    if (error) { alert('Verify failed: ' + error.message); return }
    loadUsers()
  }
  async function signIn() {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      console.log('FULL sign-in error:', error)
      alert('Sign in failed: ' + error.message)
    } else {
      console.log('Signed in OK:', data)
    }
  }

  async function signOut() {
    await supabase.auth.signOut()
  }
const [myApps, setMyApps] = useState([])
const [myListings, setMyListings] = useState([])
const [myMessages, setMyMessages] = useState([])
  const [msgText, setMsgText] = useState({})

  async function loadMessages() {
    if (!profile) return
    const { data, error } = await supabase
      .from('messages')
      .select('*, properties(title)')
      .or(`from_id.eq.${profile.id},to_id.eq.${profile.id}`)
      .order('created_at', { ascending: false })
    if (error) { console.log('Load messages error:', error); return }
    setMyMessages(data)
  }

  async function sendMessage(propertyId, toId) {
    if (!profile) { alert('Please sign in first.'); return }
    const text = msgText[propertyId] || ''
    if (!text.trim()) { alert('Type a message first.'); return }
    const { error } = await supabase.from('messages').insert({
      from_id: profile.id,
      to_id: toId,
      property_id: propertyId,
      body: text
    })
    if (error) { alert('Send failed: ' + error.message); return }
    setMsgText({ ...msgText, [propertyId]: '' })
    alert('Message sent!')
    loadMessages()
  }
  const [appsReceived, setAppsReceived] = useState([])
const [paymentsReceived, setPaymentsReceived] = useState([])

  async function loadPaymentsReceived() {
    if (!profile) return
    const { data, error } = await supabase.from('payments').select('*, leases(landlord_id, property_id, properties(title))')
    if (error) { console.log('Payments received error:', error); return }
    const mine = (data || []).filter((p) => p.leases && p.leases.landlord_id === profile.id)
    setPaymentsReceived(mine)
  }
  async function loadAppsReceived() {
    if (!profile) return
    const { data, error } = await supabase
      .from('applications')
      .select('*, properties(title, owner_id, rent)')
      .eq('status', 'pending')
    if (error) { console.log('Apps received error:', error); return }
    // keep only applications for listings this landlord owns
    const mine = (data || []).filter((a) => a.properties && a.properties.owner_id === profile.id)
    setAppsReceived(mine)
  }

  async function acceptApplication(app) {
    // 1) mark application accepted
    const { error: e1 } = await supabase.from('applications').update({ status: 'accepted' }).eq('id', app.id)
    if (e1) { alert('Accept failed: ' + e1.message); return }
    // 2) create a lease
    const { error: e2 } = await supabase.from('leases').insert({
      property_id: app.property_id,
      tenant_id: app.tenant_id,
      landlord_id: profile.id,
      rent: app.properties ? app.properties.rent : null,
      start_date: new Date().toISOString().slice(0, 10),
      signed_tenant: false,
      signed_landlord: true
    })
    if (e2) { alert('Lease creation failed: ' + e2.message); return }
    alert('Application accepted and lease created!')
    loadAppsReceived()
  }
  async function loadMyListings() {
    if (!profile) return
    const { data, error } = await supabase.from('properties').select().eq('owner_id', profile.id)
    if (error) { console.log('My listings error:', error); return }
    setMyListings(data)
  }
  const [myLeases, setMyLeases] = useState([])
  const [landlordLeases, setLandlordLeases] = useState([])
  async function loadLandlordLeases() {
    if (!profile) return
    const { data, error } = await supabase
      .from('leases')
      .select('*, properties(title, county)')
      .eq('landlord_id', profile.id)
    if (error) { console.log('Landlord leases error:', error); return }
    setLandlordLeases(data)
  }
async function signLease(leaseId) {
    const { error } = await supabase.from('leases').update({ signed_tenant: true }).eq('id', leaseId)
    if (error) { alert('Sign failed: ' + error.message); return }
    alert('Lease signed!')
    loadMyLeases()
  }
  const [myPayments, setMyPayments] = useState([])

  async function loadPayments() {
    if (!profile) return
    const { data, error } = await supabase.from('payments').select().eq('tenant_id', profile.id)
    if (error) { console.log('Load payments error:', error); return }
    setMyPayments(data)
  }

    const [payingLease, setPayingLease] = useState(null)
  const [payPhone, setPayPhone] = useState('')
  const [payStatus, setPayStatus] = useState('')

  async function startMpesaPayment(leaseId, amount) {
    if (!profile) { alert('Please sign in first.'); return }
    if (!payPhone) { alert('Enter your M-Pesa phone number (e.g. 0712345678).'); return }
    setPayStatus('Sending payment request to your phone...')

    const { data, error } = await supabase.functions.invoke('mpesa-stk-push', {
      body: { phone: payPhone, amount: amount, lease_id: leaseId, tenant_id: profile.id }
    })
    if (error || !data || data.ResponseCode !== '0') {
      setPayStatus('Could not start payment. Please try again.')
      return
    }

    const checkoutId = data.CheckoutRequestID
    setPayStatus('Check your phone and enter your M-Pesa PIN. Confirming...')

    // Give the user time to enter PIN, then check status
    await new Promise((r) => setTimeout(r, 12000))

    const { data: statusData } = await supabase.functions.invoke('mpesa-status', {
      body: { checkout_id: checkoutId }
    })
    if (statusData && statusData.status === 'paid') {
      setPayStatus('Payment received. Thank you!')
    } else {
      setPayStatus('Payment not completed yet. If you paid, it will update shortly.')
    }
    setPayingLease(null)
    loadPayments()
  }
  const [trustScore, setTrustScore] = useState(0)
  const [trustReasons, setTrustReasons] = useState([])

  function computeTrust() {
    if (!profile) return
    let score = 0
    const reasons = []
    if (profile.id_verified) { score += 30; reasons.push('Identity verified (+30)') }
    const signed = myLeases.filter((l) => l.signed_tenant).length
    if (signed > 0) { score += 30; reasons.push('Signed lease on record (+30)') }
    const payCount = myPayments.length
    if (payCount > 0) {
      const payPoints = Math.min(40, payCount * 10)
      score += payPoints
      reasons.push(payCount + ' payment(s) made (+' + payPoints + ')')
    }
    setTrustScore(Math.min(100, score))
    setTrustReasons(reasons)
  }
  useEffect(() => {
    if (profile && profile.role === 'tenant') computeTrust()
  }, [myLeases, myPayments, profile])
  async function submitReview(propertyId, landlordId) {
    const rating = reviewRating[propertyId]
    if (!rating) { alert('Please choose a star rating first.'); return }
    const { error } = await supabase.from('reviews').insert({
      property_id: propertyId,
      landlord_id: landlordId,
      tenant_id: profile.id,
      rating: Number(rating),
      comment: reviewComment[propertyId] || null
    })
    if (error) { console.log('Review insert error:', error); alert('Could not submit review: ' + error.message); return }
    alert('Review submitted. Thank you!')
    setReviewComment({ ...reviewComment, [propertyId]: '' })
    setReviewRating({ ...reviewRating, [propertyId]: '' })
    loadRatings()
  }
  async function loadMyLeases() {
    if (!profile) return
    const { data, error } = await supabase
      .from('leases')
      .select('*, properties(title, county)')
      .eq('tenant_id', profile.id)
    if (error) { console.log('My leases error:', error); return }
    setMyLeases(data)
  }
  async function loadMyApps() {
    if (!profile) return
    const { data, error } = await supabase
      .from('applications')
      .select('*, properties(title, county, rent)')
      .eq('tenant_id', profile.id)
    if (error) { console.log('My apps error:', error); return }
    setMyApps(data)
  }
  const [myFavs, setMyFavs] = useState([])

  async function loadFavs() {
    if (!profile) return
    const { data, error } = await supabase
      .from('favorites')
      .select('*, properties(title, county, rent)')
      .eq('user_id', profile.id)
    if (error) { console.log('Load favs error:', error); return }
    setMyFavs(data)
  }

  async function addFavorite(propertyId) {
    if (!profile) { alert('Please sign in first.'); return }
    const { error } = await supabase.from('favorites').insert({ user_id: profile.id, property_id: propertyId })
    if (error) { alert('Save failed: ' + error.message); return }
    loadFavs()
  }

  async function removeFavorite(favId) {
    const { error } = await supabase.from('favorites').delete().eq('id', favId)
    if (error) { alert('Remove failed: ' + error.message); return }
    loadFavs()
  }
  async function applyToProperty(propertyId) {
    if (!profile) { alert('Please sign in first.'); return }
    const { error } = await supabase.from('applications').insert({
      property_id: propertyId,
      tenant_id: profile.id,
      status: 'pending',
      message: 'I am interested in this property.'
    })
    if (error) { alert('Apply failed: ' + error.message); return }
    alert('Application sent!')
    loadMyApps()
  }
  async function addProperty() {
    const { data, error } = await supabase.from('properties').insert({
      owner_id: profile.id,
      title: newTitle,
      county: newCounty,
      town: newTown,
      rent: Number(newRent),
      area: newArea ? Number(newArea) : null, amenities: newAmenities.length ? newAmenities.join(', ') : null,
            gps_lat: newLat,
      gps_lng: newLng,
      listing_status: 'pending',
      occupancy: 'available'
    }).select()

    if (error) {
      console.log('Insert error:', error)
      alert('Could not add property: ' + error.message)
    } else {
      console.log('Added:', data)
      setProperties([...properties, ...data])
            setNewTitle(''); setNewCounty(''); setNewTown(''); setNewRent(''); setNewArea(''); setNewAmenities([]); setNewLat(null); setNewLng(null)
    }
  }
  const isAdmin = user && user.email === 'admin@muturelink.co.ke'
  const openDashboard = () => {
    setShowDashboard(true); setShowHowItWorks(false); setDashSection('overview')
    if (profile && profile.role === 'admin') { loadUsers(); loadPending(); loadStats(); loadAnalytics(); loadFraud() }
  }
  const navLink = (label, active, onClick) => (
    <a onClick={onClick} style={{ cursor: 'pointer', borderBottom: active ? '2px solid #14B8A6' : '2px solid transparent', paddingBottom: '4px' }}>{label}</a>
  )
  const sideItem = (key, label) => (
    <div onClick={() => setDashSection(key)} style={{
      cursor: 'pointer', padding: '11px 14px', borderRadius: '10px', marginBottom: '4px',
      fontWeight: 800, fontSize: '14px',
      background: dashSection === key ? '#14B8A6' : 'transparent',
      color: dashSection === key ? '#fff' : '#93A1B5'
    }}>{label}</div>
  )
  const tenantMenu = [['overview', 'Overview'], ['applications', 'My applications'], ['lease', 'My lease'], ['payments', 'Payments'], ['favorites', 'Favorites'], ['messages', 'Messages']]
  const landlordMenu = [['overview', 'Overview'], ['listings', 'My properties'], ['applications', 'Applications'], ['leases', 'Leases'], ['payments', 'Payments'], ['add', 'Add property'], ['messages', 'Messages']]
  const adminMenu = [['overview', 'Overview'], ['approvals', 'Listing approvals'], ['fraud', 'Fraud center'], ['users', 'Users'], ['analytics', 'Analytics']]
  const roleMenu = profile ? (profile.role === 'tenant' ? tenantMenu : profile.role === 'landlord' ? landlordMenu : profile.role === 'admin' ? adminMenu : []) : []

  return (
    <div>
      <nav style={{
        position: 'sticky', top: 0, zIndex: 40, background: 'rgba(255,255,255,0.96)',
        backdropFilter: 'blur(12px)', borderBottom: '1px solid #DCE4EC', padding: '12px 0'
      }}>
        <div style={{
          maxWidth: '1240px', margin: '0 auto', padding: '0 20px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 900, fontSize: '22px', letterSpacing: '-0.03em' }}>
            <Logo />
            <span>Mutu<span style={{ color: '#0F8F83' }}>Rental</span>Link</span>
          </div>
          <div style={{ display: 'flex', gap: '22px', fontSize: '14px', fontWeight: 700, color: '#41526A' }}>
            {navLink('Find Homes', !showHowItWorks && !showDashboard, () => { setShowHowItWorks(false); setShowDashboard(false) })}
            {navLink('How it works', showHowItWorks, () => { setShowHowItWorks(true); setShowDashboard(false) })}
            {profile && navLink('Dashboard', showDashboard, openDashboard)}
          </div>
          <div>
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '13px', fontWeight: 700, color: '#66758A' }}>{user.email} · {profile ? profile.role : '...'}</span>
                <button onClick={signOut}
                  style={{ padding: '9px 14px', borderRadius: '10px', border: '1px solid #DCE4EC', background: '#fff', fontWeight: 800, fontSize: '13px', cursor: 'pointer' }}>
                  Sign out
                </button>
              </div>
            ) : (
              <button onClick={() => setShowLogin(!showLogin)}
                style={{ padding: '9px 16px', borderRadius: '10px', border: 'none', background: '#14B8A6', color: '#fff', fontWeight: 800, fontSize: '13px', cursor: 'pointer' }}>
                Sign in
              </button>
            )}
          </div>
        </div>
      </nav>

      
      {showHowItWorks && (
        <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '32px 20px' }}>
          <h1 style={{ fontSize: '38px', margin: '0 0 6px', color: '#10233D' }}>How MutuRentalLink works</h1>
          <p style={{ color: '#66758A', fontSize: '16px', margin: '0 0 28px' }}>The trust layer traditional listing sites don't have.</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            {[
              { n: 1, title: 'Search verified homes', body: 'Filter by county, town, price, type and amenities. Every result is fraud-checked before it appears.' },
              { n: 2, title: 'Read the smart report', body: 'See the neighborhood score, landlord reputation, and a fraud-risk score computed from real signals — not marketing.' },
              { n: 3, title: 'Apply and sign online', body: 'Send an application, chat with the landlord, and sign a digital lease once approved.' },
              { n: 4, title: 'Pay rent by M-Pesa', body: 'Pay deposit and rent, get digital receipts, and track your history. (Live payments need a Daraja shortcode.)' }
            ].map(step => (
              <div key={step.n} style={{ background: '#fff', border: '1px solid #DCE4EC', borderRadius: '16px', padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <div style={{ width: '30px', height: '30px', borderRadius: '8px', background: '#D5F3EE', color: '#0F8F83', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>{step.n}</div>
                  <div style={{ fontWeight: 800, fontSize: '17px', color: '#10233D' }}>{step.title}</div>
                </div>
                <div style={{ color: '#66758A', fontSize: '15px', lineHeight: 1.5 }}>{step.body}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      
      {reportProperty && (
        <div onClick={() => setReportProperty(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(13,27,42,0.55)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '40px 20px', overflowY: 'auto', zIndex: 1000 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: 'min(720px, 100%)', background: '#fff', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 24px 60px rgba(13,27,42,0.28)' }}>
            <div style={{ padding: '24px 24px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h2 style={{ fontSize: '26px', margin: '0 0 4px', color: '#10233D' }}>{reportProperty.title}</h2>
                <div style={{ color: '#66758A', fontSize: '15px' }}>{reportProperty.town}, {reportProperty.county}</div>
              </div>
              <button onClick={() => setReportProperty(null)} style={{ border: '1px solid #DCE4EC', background: '#fff', borderRadius: '10px', width: '36px', height: '36px', fontSize: '18px', cursor: 'pointer', color: '#66758A' }}>×</button>
            </div>
            <div style={{ padding: '24px' }}>
              <div style={{ fontSize: '24px', fontWeight: 900, color: '#0F8F83', marginBottom: '8px' }}>
                KSh {reportProperty.rent ? reportProperty.rent.toLocaleString() : '—'}<span style={{ fontSize: '13px', color: '#66758A', fontWeight: 600 }}> / month</span>
              </div>
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', color: '#66758A', fontSize: '14px', marginBottom: '14px' }}>
                <span>{reportProperty.bedrooms ?? '?'} bed</span>
                <span>{reportProperty.bathrooms ?? '?'} bath</span>
                <span>{reportProperty.ptype || 'Property'}</span>
              </div>
              <p style={{ color: '#55657A', fontSize: '15px', lineHeight: 1.6, margin: '0 0 20px' }}>{reportProperty.description || 'No description provided.'}</p>

              <div style={{ background: '#F4F7F9', borderRadius: '14px', padding: '18px', marginBottom: '20px' }}>
                <div style={{ fontWeight: 800, fontSize: '16px', color: '#10233D', marginBottom: '14px' }}>Smart property report</div>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1, minWidth: '120px', background: '#fff', borderRadius: '10px', padding: '14px', textAlign: 'center' }}>
                    <div style={{ fontWeight: 900, fontSize: '22px', color: (reportProperty.score ?? 0) > 30 ? '#DC2626' : '#0F8F83' }}>{reportProperty.score ?? 0}</div>
                    <div style={{ fontSize: '12px', color: '#66758A' }}>Fraud risk</div>
                  </div>
                  <div style={{ flex: 1, minWidth: '120px', background: '#fff', borderRadius: '10px', padding: '14px', textAlign: 'center' }}>
                    <div style={{ fontWeight: 900, fontSize: '22px', color: '#10233D' }}>{ratings[reportProperty.id] ? ratings[reportProperty.id].toFixed(1) : 'New'}</div>
                    <div style={{ fontSize: '12px', color: '#66758A' }}>Landlord rating</div>
                  </div>
                  <div style={{ flex: 1, minWidth: '120px', background: '#fff', borderRadius: '10px', padding: '14px', textAlign: 'center' }}>
                    <div style={{ fontWeight: 900, fontSize: '22px', color: reportProperty.ownership_verified ? '#0F8F83' : '#66758A' }}>{reportProperty.ownership_verified ? '✓' : '—'}</div>
                    <div style={{ fontSize: '12px', color: '#66758A' }}>Ownership</div>
                  </div>
                </div>
                                {neighborhood ? (
                  <div style={{ marginTop: '16px' }}>
                    <div style={{ fontWeight: 800, fontSize: '15px', color: '#10233D', marginBottom: '10px' }}>Neighborhood scores</div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 20px' }}>
                      {[
                        ['Security', neighborhood.security, false],
                        ['Water', neighborhood.water, false],
                        ['Electricity', neighborhood.electricity, false],
                        ['Internet', neighborhood.internet, false],
                        ['Transport', neighborhood.transport, false],
                        ['Schools', neighborhood.schools, false],
                        ['Hospitals', neighborhood.hospitals, false],
                        ['Shopping', neighborhood.shopping, false],
                        ['Flood risk', neighborhood.flood_risk, true],
                        ['Noise', neighborhood.noise, true]
                      ].map(([label, value, inverse]) => {
                        const good = inverse ? value <= 35 : value >= 70
                        const mid = inverse ? value <= 60 : value >= 50
                        const color = good ? '#0F8F83' : mid ? '#F59E0B' : '#DC2626'
                        return (
                          <div key={label}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '3px' }}>
                              <span style={{ color: '#55657A' }}>{label}{inverse ? ' (lower is better)' : ''}</span>
                              <span style={{ fontWeight: 800, color }}>{value}</span>
                            </div>
                            <div style={{ height: '6px', background: '#EEF2F6', borderRadius: '999px', overflow: 'hidden' }}>
                              <div style={{ width: value + '%', height: '100%', background: color }}></div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ) : (
                  <div style={{ fontSize: '12px', color: '#66758A', marginTop: '12px' }}>No neighborhood data for this area yet.</div>
                )}
              </div>

              {profile && profile.role === 'tenant' && (
                <div>
                  <div style={{ fontSize: '11px', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#718096', fontWeight: 900, marginBottom: '6px' }}>Message to landlord</div>
                  <input value={msgText[reportProperty.id] || ''} onChange={(e) => setMsgText({ ...msgText, [reportProperty.id]: e.target.value })} placeholder="I'd like to book a viewing for this property."
                    style={{ width: '100%', boxSizing: 'border-box', padding: '12px', borderRadius: '10px', border: '1px solid #DCE4EC', fontSize: '14px', marginBottom: '12px' }} />
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={() => addFavorite(reportProperty.id)} style={{ flex: 1, padding: '12px', borderRadius: '10px', border: '1px solid #14B8A6', background: '#fff', color: '#0F8F83', fontWeight: 800, fontSize: '14px', cursor: 'pointer' }}>♥ Save</button>
                    <button onClick={() => { sendMessage(reportProperty.id, reportProperty.owner_id); applyToProperty(reportProperty.id) }} style={{ flex: 2, padding: '12px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg,#14B8A6,#0F8F83)', color: '#fff', fontWeight: 800, fontSize: '14px', cursor: 'pointer' }}>Apply &amp; request viewing</button>
                  </div>
                </div>
              )}
              {(!profile || profile.role !== 'tenant') && (
                <div style={{ color: '#66758A', fontSize: '14px' }}>Sign in as a tenant to apply or message the landlord.</div>
              )}
            </div>
          </div>
        </div>
      )}

      
      {showDashboard && profile && (
        <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '24px 20px', display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
          <aside style={{ width: '230px', flexShrink: 0, background: '#0D1B2A', borderRadius: '18px', padding: '18px' }}>
            <div style={{ color: '#fff', fontWeight: 900, fontSize: '15px' }}>MutuRentalLink</div>
            <div style={{ color: '#93A1B5', fontSize: '12px', marginBottom: '16px' }}>{profile.name || user.email} · {profile.role}</div>
            {roleMenu.map(([key, label]) => sideItem(key, label))}
          </aside>
          <main style={{ flex: 1, background: '#fff', border: '1px solid #DCE4EC', borderRadius: '18px', padding: '24px', minHeight: '480px' }}>

            
            {profile.role === 'tenant' && dashSection === 'overview' && (
              <div>
                <h2 style={{ fontSize: '26px', margin: '0 0 16px', color: '#10233D' }}>Welcome back, {profile.name ? profile.name.split(' ')[0] : 'there'}</h2>
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '24px' }}>
                  <div style={{ flex: 1, minWidth: '150px', background: '#F4F7F9', borderRadius: '14px', padding: '18px' }}>
                    <div style={{ fontSize: '26px', fontWeight: 900, color: '#10233D' }}>{myApps.length}</div>
                    <div style={{ color: '#66758A', fontSize: '13px' }}>Applications sent</div>
                  </div>
                  <div style={{ flex: 1, minWidth: '150px', background: '#F4F7F9', borderRadius: '14px', padding: '18px' }}>
                    <div style={{ fontSize: '26px', fontWeight: 900, color: '#10233D' }}>{myLeases.length}</div>
                    <div style={{ color: '#66758A', fontSize: '13px' }}>Active lease</div>
                  </div>
                  <div style={{ flex: 1, minWidth: '150px', background: '#F4F7F9', borderRadius: '14px', padding: '18px' }}>
                    <div style={{ fontSize: '26px', fontWeight: 900, color: '#10233D' }}>{trustScore}/100</div>
                    <div style={{ color: '#66758A', fontSize: '13px' }}>Trust score</div>
                  </div>
                </div>
                <div style={{ background: '#F4F7F9', borderRadius: '14px', padding: '20px' }}>
                  <div style={{ fontWeight: 800, fontSize: '16px', color: '#10233D', marginBottom: '10px' }}>Your tenant trust score</div>
                  {trustReasons.length === 0 ? (
                    <div style={{ color: '#66758A' }}>Build your score by verifying your identity, signing a lease, and making payments.</div>
                  ) : (
                    trustReasons.map((r, idx) => (
                      <div key={idx} style={{ fontSize: '14px', color: '#166534', marginBottom: '4px' }}>✓ {r}</div>
                    ))
                  )}
                </div>
              </div>
            )}
            {profile.role === 'tenant' && dashSection === 'applications' && (
              <div>
                <h2 style={{ fontSize: '24px', margin: '0 0 16px', color: '#10233D' }}>My applications</h2>
                {myApps.length === 0 ? (
                  <div style={{ color: '#66758A' }}>You haven't applied to any listings yet.</div>
                ) : (
                  myApps.map((a) => (
                    <div key={a.id} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '13px 0', borderTop: '1px solid #DCE4EC', fontSize: '14px', alignItems: 'center' }}>
                      <div style={{ fontWeight: 700 }}>{a.properties ? a.properties.title : 'Listing'}</div>
                      <div style={{ color: '#66758A' }}>{a.properties ? a.properties.county : ''}</div>
                      <div>{a.properties ? 'KSh ' + a.properties.rent.toLocaleString() : ''}</div>
                      <div><span style={{ fontSize: '12px', fontWeight: 700, padding: '4px 10px', borderRadius: '999px', background: '#FEF3C7', color: '#92400E' }}>{a.status}</span></div>
                    </div>
                  ))
                )}
              </div>
            )}
            {profile.role === 'tenant' && dashSection === 'lease' && (
              <div>
                <h2 style={{ fontSize: '24px', margin: '0 0 16px', color: '#10233D' }}>My lease</h2>
                                            <div style={{ background: '#FEF3C7', border: '1px solid #FDE68A', color: '#92400E', borderRadius: '10px', padding: '12px 14px', fontSize: '13px', marginBottom: '16px' }}>
                  ⚠ M-Pesa payments run in Safaricom sandbox (test mode). Real money moves only after go-live with a registered Paybill.
                </div>
                {myLeases.length === 0 ? (
                  <div style={{ color: '#66758A' }}>No active lease yet.</div>
                ) : (
                  myLeases.map((l) => (
                    <div key={l.id} style={{ padding: '16px 0', borderTop: '1px solid #DCE4EC' }}>
                      <div style={{ fontWeight: 800, fontSize: '16px' }}>{l.properties ? l.properties.title : 'Property'}</div>
                      <div style={{ color: '#66758A', fontSize: '14px', margin: '4px 0' }}>{l.properties ? l.properties.county : ''} · KSh {l.rent ? l.rent.toLocaleString() : '—'}/month</div>
                      <div style={{ color: '#66758A', fontSize: '13px' }}>Start date: {l.start_date}</div>
                                           <div style={{ marginTop: '10px' }}>
                        {payingLease === l.id ? (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '320px' }}>
                            <input value={payPhone} onChange={(e) => setPayPhone(e.target.value)} placeholder="M-Pesa phone e.g. 0712345678"
                              style={{ padding: '10px', borderRadius: '8px', border: '1px solid #DCE4EC', fontSize: '14px' }} />
                            <div style={{ display: 'flex', gap: '8px' }}>
                              <button onClick={() => startMpesaPayment(l.id, l.rent)} style={{ padding: '9px 16px', borderRadius: '10px', border: 'none', background: '#0F8F83', color: '#fff', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>Send M-Pesa request</button>
                              <button onClick={() => { setPayingLease(null); setPayStatus('') }} style={{ padding: '9px 16px', borderRadius: '10px', border: '1px solid #DCE4EC', background: '#fff', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>Cancel</button>
                            </div>
                            {payStatus && <div style={{ fontSize: '13px', color: '#0F8F83', fontWeight: 600 }}>{payStatus}</div>}
                          </div>
                        ) : (
                          <button onClick={() => { setPayingLease(l.id); setPayStatus('') }} style={{ padding: '9px 16px', borderRadius: '10px', border: 'none', background: '#0F8F83', color: '#fff', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>Pay rent by M-Pesa (KSh {l.rent ? l.rent.toLocaleString() : '—'})</button>
                        )}
                      </div>
                      <div style={{ marginTop: '10px', fontSize: '13px', color: '#66758A' }}>
                        Payments made: {myPayments.filter((pay) => pay.lease_id === l.id).length} · Total paid: KSh {myPayments.filter((pay) => pay.lease_id === l.id).reduce((sum, pay) => sum + (pay.amount || 0), 0).toLocaleString()}
                      </div>
                      <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                        <span style={{ fontSize: '12px', fontWeight: 700, padding: '4px 10px', borderRadius: '999px', background: l.signed_landlord ? '#DCFCE7' : '#FEF3C7', color: l.signed_landlord ? '#166534' : '#92400E' }}>Landlord {l.signed_landlord ? 'signed' : 'unsigned'}</span>
                        <span style={{ fontSize: '12px', fontWeight: 700, padding: '4px 10px', borderRadius: '999px', background: l.signed_tenant ? '#DCFCE7' : '#FEF3C7', color: l.signed_tenant ? '#166534' : '#92400E' }}>Tenant {l.signed_tenant ? 'signed' : 'unsigned'}</span>
                      </div>
                      {!l.signed_tenant && (
                        <button onClick={() => signLease(l.id)} style={{ marginTop: '10px', padding: '9px 16px', borderRadius: '10px', border: 'none', background: '#14B8A6', color: '#fff', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>
                          Sign lease
                        </button>
                      )}
                      <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px dashed #DCE4EC' }}>
                        <div style={{ fontWeight: 800, fontSize: '14px', color: '#10233D', marginBottom: '8px' }}>Leave a review</div>
                        <div style={{ display: 'flex', gap: '6px', marginBottom: '10px' }}>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <span key={star} onClick={() => setReviewRating({ ...reviewRating, [l.property_id]: star })}
                              style={{ cursor: 'pointer', fontSize: '26px', color: (reviewRating[l.property_id] || 0) >= star ? '#F59E0B' : '#DCE4EC' }}>★</span>
                          ))}
                        </div>
                        <textarea value={reviewComment[l.property_id] || ''} onChange={(e) => setReviewComment({ ...reviewComment, [l.property_id]: e.target.value })}
                          placeholder="Share your experience with this property and landlord…"
                          style={{ width: '100%', boxSizing: 'border-box', padding: '10px', borderRadius: '10px', border: '1px solid #DCE4EC', fontSize: '14px', minHeight: '60px', resize: 'vertical' }} />
                        <button onClick={() => submitReview(l.property_id, l.landlord_id)}
                          style={{ marginTop: '10px', padding: '9px 16px', borderRadius: '10px', border: 'none', background: '#0F8F83', color: '#fff', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>
                          Submit review
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
            {profile.role === 'tenant' && dashSection === 'payments' && (
              <div>
                <h2 style={{ fontSize: '24px', margin: '0 0 16px', color: '#10233D' }}>Payments</h2>
                                            <div style={{ background: '#FEF3C7', border: '1px solid #FDE68A', color: '#92400E', borderRadius: '10px', padding: '12px 14px', fontSize: '13px', marginBottom: '16px' }}>
                  ⚠ M-Pesa runs in Safaricom sandbox (test mode). Payments here are test transactions until go-live.
                </div>
                {myPayments.length === 0 ? (
                  <div style={{ color: '#66758A' }}>No payments made yet.</div>
                ) : (
                  myPayments.map((p) => (
                    <div key={p.id} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', padding: '13px 0', borderTop: '1px solid #DCE4EC', fontSize: '14px', alignItems: 'center' }}>
                      <div style={{ fontWeight: 700 }}>Lease #{p.lease_id}</div>
                      <div>KSh {p.amount ? p.amount.toLocaleString() : '—'}</div>
                      <div><span style={{ fontSize: '12px', fontWeight: 700, padding: '4px 10px', borderRadius: '999px', background: '#DCFCE7', color: '#166534' }}>{p.status || 'paid'}</span></div>
                    </div>
                  ))
                )}
              </div>
            )}
            {profile.role === 'tenant' && dashSection === 'favorites' && (
              <div>
                <h2 style={{ fontSize: '24px', margin: '0 0 16px', color: '#10233D' }}>Favorites</h2>
                {myFavs.length === 0 ? (
                  <div style={{ color: '#66758A' }}>No saved listings yet.</div>
                ) : (
                  myFavs.map((f) => (
                    <div key={f.id} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '13px 0', borderTop: '1px solid #DCE4EC', fontSize: '14px', alignItems: 'center' }}>
                      <div style={{ fontWeight: 700 }}>{f.properties ? f.properties.title : 'Listing'}</div>
                      <div style={{ color: '#66758A' }}>{f.properties ? f.properties.county : ''}</div>
                      <div>{f.properties ? 'KSh ' + f.properties.rent.toLocaleString() : ''}</div>
                      <div><button onClick={() => removeFavorite(f.id)} style={{ padding: '5px 10px', borderRadius: '8px', border: '1px solid #DCE4EC', background: '#fff', fontWeight: 700, fontSize: '12px', cursor: 'pointer' }}>Remove</button></div>
                    </div>
                  ))
                )}
              </div>
            )}

            
            {profile.role === 'landlord' && dashSection === 'overview' && (
              <div>
                <h2 style={{ fontSize: '26px', margin: '0 0 16px', color: '#10233D' }}>Landlord overview</h2>
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1, minWidth: '150px', background: '#F4F7F9', borderRadius: '14px', padding: '18px' }}>
                    <div style={{ fontSize: '26px', fontWeight: 900, color: '#10233D' }}>{myListings.length}</div>
                    <div style={{ color: '#66758A', fontSize: '13px' }}>Listings</div>
                  </div>
                  <div style={{ flex: 1, minWidth: '150px', background: '#F4F7F9', borderRadius: '14px', padding: '18px' }}>
                    <div style={{ fontSize: '26px', fontWeight: 900, color: '#10233D' }}>{appsReceived.length}</div>
                    <div style={{ color: '#66758A', fontSize: '13px' }}>Applications</div>
                  </div>
                  <div style={{ flex: 1, minWidth: '150px', background: '#F4F7F9', borderRadius: '14px', padding: '18px' }}>
                    <div style={{ fontSize: '26px', fontWeight: 900, color: '#10233D' }}>KSh {paymentsReceived.reduce((s, p) => s + (p.amount || 0), 0).toLocaleString()}</div>
                    <div style={{ color: '#66758A', fontSize: '13px' }}>Rent collected</div>
                  </div>
                </div>
              </div>
            )}
            {profile.role === 'landlord' && dashSection === 'listings' && (
              <div>
                <h2 style={{ fontSize: '24px', margin: '0 0 16px', color: '#10233D' }}>My properties</h2>
                {myListings.length === 0 ? (
                  <div style={{ color: '#66758A' }}>You haven't listed any properties yet.</div>
                ) : (
                  myListings.map((p) => (
                    <div key={p.id} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '13px 0', borderTop: '1px solid #DCE4EC', fontSize: '14px', alignItems: 'center' }}>
                      <div style={{ fontWeight: 700 }}>{p.title}</div>
                      <div style={{ color: '#66758A' }}>{p.county}</div>
                      <div>KSh {p.rent ? p.rent.toLocaleString() : '—'}</div>
                      <div><span style={{ fontSize: '12px', fontWeight: 700, padding: '4px 10px', borderRadius: '999px', background: p.listing_status === 'approved' ? '#DCFCE7' : p.listing_status === 'rejected' ? '#FEE2E2' : '#FEF3C7', color: p.listing_status === 'approved' ? '#166534' : p.listing_status === 'rejected' ? '#991B1B' : '#92400E' }}>{p.listing_status}</span></div>
                    </div>
                  ))
                )}
              </div>
            )}
            {profile.role === 'landlord' && dashSection === 'applications' && (
              <div>
                <h2 style={{ fontSize: '24px', margin: '0 0 16px', color: '#10233D' }}>Applications received</h2>
                {appsReceived.length === 0 ? (
                  <div style={{ color: '#66758A' }}>No applications yet.</div>
                ) : (
                  appsReceived.map((a) => (
                    <div key={a.id} style={{ display: 'grid', gridTemplateColumns: '2fr 2fr 1fr', padding: '13px 0', borderTop: '1px solid #DCE4EC', fontSize: '14px', alignItems: 'center' }}>
                      <div style={{ fontWeight: 700 }}>{a.properties ? a.properties.title : 'Listing'}</div>
                      <div style={{ color: '#66758A' }}>{a.message}</div>
                      <div><button onClick={() => acceptApplication(a)} style={{ padding: '6px 12px', borderRadius: '8px', border: 'none', background: '#14B8A6', color: '#fff', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}>Accept</button></div>
                    </div>
                  ))
                )}
              </div>
            )}
            {profile.role === 'landlord' && dashSection === 'leases' && (
              <div>
                <h2 style={{ fontSize: '24px', margin: '0 0 16px', color: '#10233D' }}>Leases</h2>
                {landlordLeases.length === 0 ? (
                  <div style={{ color: '#66758A' }}>No leases yet. When you accept an application, a lease is created here.</div>
                ) : (
                  landlordLeases.map((l) => (
                    <div key={l.id} style={{ padding: '16px 0', borderTop: '1px solid #DCE4EC' }}>
                      <div style={{ fontWeight: 800, fontSize: '16px' }}>{l.properties ? l.properties.title : 'Property'}</div>
                      <div style={{ color: '#66758A', fontSize: '14px', margin: '4px 0' }}>{l.properties ? l.properties.county : ''} · KSh {l.rent ? l.rent.toLocaleString() : '—'}/month</div>
                      <div style={{ color: '#66758A', fontSize: '13px' }}>Start date: {l.start_date}</div>
                      <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                        <span style={{ fontSize: '12px', fontWeight: 700, padding: '4px 10px', borderRadius: '999px', background: l.signed_landlord ? '#DCFCE7' : '#FEF3C7', color: l.signed_landlord ? '#166534' : '#92400E' }}>Landlord {l.signed_landlord ? 'signed' : 'unsigned'}</span>
                        <span style={{ fontSize: '12px', fontWeight: 700, padding: '4px 10px', borderRadius: '999px', background: l.signed_tenant ? '#DCFCE7' : '#FEF3C7', color: l.signed_tenant ? '#166534' : '#92400E' }}>Tenant {l.signed_tenant ? 'signed' : 'unsigned'}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
            {profile.role === 'landlord' && dashSection === 'payments' && (
              <div>
                <h2 style={{ fontSize: '24px', margin: '0 0 16px', color: '#10233D' }}>Payments received</h2>
                {paymentsReceived.length === 0 ? (
                  <div style={{ color: '#66758A' }}>No payments received yet.</div>
                ) : (
                  paymentsReceived.map((p) => (
                    <div key={p.id} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', padding: '13px 0', borderTop: '1px solid #DCE4EC', fontSize: '14px', alignItems: 'center' }}>
                      <div style={{ fontWeight: 700 }}>{p.leases && p.leases.properties ? p.leases.properties.title : 'Property'}</div>
                      <div>KSh {p.amount ? p.amount.toLocaleString() : '—'}</div>
                      <div><span style={{ fontSize: '12px', fontWeight: 700, padding: '4px 10px', borderRadius: '999px', background: '#DCFCE7', color: '#166534' }}>{p.status}</span></div>
                    </div>
                  ))
                )}
              </div>
            )}
            {profile.role === 'landlord' && dashSection === 'add' && (
              <div>
                <h2 style={{ fontSize: '24px', margin: '0 0 16px', color: '#10233D' }}>Add a property</h2>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <input placeholder="Title" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #DCE4EC' }} />
                  <input placeholder="County" value={newCounty} onChange={(e) => setNewCounty(e.target.value)} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #DCE4EC' }} />
                  <input placeholder="Town" value={newTown} onChange={(e) => setNewTown(e.target.value)} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #DCE4EC' }} />
                  <input placeholder="Rent" value={newRent} onChange={(e) => setNewRent(e.target.value)} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #DCE4EC' }} />
                  <input placeholder="Area (m²)" value={newArea} onChange={(e) => setNewArea(e.target.value)} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #DCE4EC' }} />
                                    <div style={{ width: '100%' }}>
                    <label style={{ fontSize: '11px', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#718096', fontWeight: 900 }}>Click the map to set location</label>
                    <LocationPicker lat={newLat} lng={newLng} onPick={(la, ln) => { setNewLat(la); setNewLng(ln) }} />
                    <div style={{ fontSize: '12px', color: '#66758A', marginTop: '6px' }}>
                      {newLat && newLng ? 'Pinned: ' + newLat.toFixed(4) + ', ' + newLng.toFixed(4) : 'No location set yet'}
                    </div>
                  </div>
                  <div style={{ width: '100%', display: 'flex', flexWrap: 'wrap', gap: '8px', margin: '4px 0' }}>
                    {AMENITIES.map((a) => {
                      const on = newAmenities.includes(a)
                      return (
                        <span key={a} onClick={() => setNewAmenities(on ? newAmenities.filter((x) => x !== a) : [...newAmenities, a])}
                          style={{ cursor: 'pointer', fontSize: '13px', fontWeight: 700, padding: '7px 12px', borderRadius: '999px', border: '1px solid', borderColor: on ? '#14B8A6' : '#DCE4EC', background: on ? '#D5F3EE' : '#fff', color: on ? '#0F8F83' : '#41526A' }}>
                          {a}
                        </span>
                      )
                    })}
                  </div>
                  <button onClick={addProperty} style={{ padding: '10px 16px', borderRadius: '8px', border: 'none', background: '#14B8A6', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>Add property</button>
                </div>
              </div>
            )}

            
            {profile.role === 'admin' && dashSection === 'overview' && (
              <div>
                <h2 style={{ fontSize: '26px', margin: '0 0 16px', color: '#10233D' }}>Overview</h2>
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1, minWidth: '150px', background: '#F4F7F9', borderRadius: '14px', padding: '18px' }}>
                    <div style={{ fontSize: '26px', fontWeight: 900, color: '#0F8F83' }}>{stats.users}</div>
                    <div style={{ color: '#66758A', fontSize: '13px' }}>Total users</div>
                  </div>
                  <div style={{ flex: 1, minWidth: '150px', background: '#F4F7F9', borderRadius: '14px', padding: '18px' }}>
                    <div style={{ fontSize: '26px', fontWeight: 900, color: '#0F8F83' }}>{stats.listings}</div>
                    <div style={{ color: '#66758A', fontSize: '13px' }}>Approved listings</div>
                  </div>
                  <div style={{ flex: 1, minWidth: '150px', background: '#F4F7F9', borderRadius: '14px', padding: '18px' }}>
                    <div style={{ fontSize: '26px', fontWeight: 900, color: stats.pending > 0 ? '#F59E0B' : '#0F8F83' }}>{stats.pending}</div>
                    <div style={{ color: '#66758A', fontSize: '13px' }}>Pending approval</div>
                  </div>
                </div>
              </div>
            )}
            {profile.role === 'admin' && dashSection === 'analytics' && (
              <div>
                <h2 style={{ fontSize: '24px', margin: '0 0 16px', color: '#10233D' }}>Analytics</h2>
                <div style={{ fontWeight: 700, marginBottom: '12px' }}>Approved listings by county</div>
                {countyData.length === 0 ? (
                  <div style={{ color: '#66758A' }}>No data yet.</div>
                ) : (
                  <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={countyData}>
                      <XAxis dataKey="county" />
                      <YAxis allowDecimals={false} />
                      <Tooltip />
                      <Bar dataKey="count" fill="#14B8A6" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            )}
            {profile.role === 'admin' && dashSection === 'approvals' && (
              <div>
                <h2 style={{ fontSize: '24px', margin: '0 0 16px', color: '#10233D' }}>Listing approvals</h2>
                {pendingProps.length === 0 ? (
                  <div style={{ color: '#66758A' }}>No listings awaiting approval.</div>
                ) : (
                  pendingProps.map((p) => (
                    <div key={p.id} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '13px 0', borderTop: '1px solid #DCE4EC', fontSize: '14px', alignItems: 'center' }}>
                      <div style={{ fontWeight: 700 }}>{p.title}</div>
                      <div style={{ color: '#66758A' }}>{p.county}</div>
                      <div><button onClick={() => decideProperty(p.id, 'approved')} style={{ padding: '6px 12px', borderRadius: '8px', border: 'none', background: '#14B8A6', color: '#fff', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}>Approve</button></div>
                      <div><button onClick={() => decideProperty(p.id, 'rejected')} style={{ padding: '6px 12px', borderRadius: '8px', border: '1px solid #DCE4EC', background: '#fff', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}>Reject</button></div>
                    </div>
                  ))
                )}
              </div>
            )}
            {profile.role === 'admin' && dashSection === 'fraud' && (
              <div>
                <h2 style={{ fontSize: '24px', margin: '0 0 16px', color: '#10233D' }}>Fraud center</h2>
                {fraudList.length === 0 ? (
                  <div style={{ color: '#66758A' }}>No listings to analyze.</div>
                ) : (
                  fraudList.map((p) => (
                    <div key={p.id} style={{ padding: '13px 0', borderTop: '1px solid #DCE4EC', fontSize: '14px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ fontWeight: 700 }}>{p.title}</div>
                        <span style={{ fontSize: '12px', fontWeight: 700, padding: '4px 10px', borderRadius: '999px', background: p.band === 'high' ? '#FEE2E2' : p.band === 'medium' ? '#FEF3C7' : '#DCFCE7', color: p.band === 'high' ? '#991B1B' : p.band === 'medium' ? '#92400E' : '#166534' }}>Risk {p.score}</span>
                      </div>
                      <div style={{ color: '#66758A', fontSize: '13px' }}>{p.reasons.length ? p.reasons.join(' · ') : 'No flags'}</div>
                    </div>
                  ))
                )}
              </div>
            )}
            {profile.role === 'admin' && dashSection === 'users' && (
              <div>
                <h2 style={{ fontSize: '24px', margin: '0 0 16px', color: '#10233D' }}>Users</h2>
                {allUsers.length === 0 ? (
                  <div style={{ color: '#66758A' }}>No users found.</div>
                ) : (
                  allUsers.map((u) => (
                    <div key={u.id} style={{ display: 'grid', gridTemplateColumns: '2fr 2fr 1fr 1fr', padding: '13px 0', borderTop: '1px solid #DCE4EC', fontSize: '14px', alignItems: 'center' }}>
                      <div style={{ fontWeight: 700 }}>{u.name}</div>
                      <div style={{ color: '#66758A' }}>{u.email}</div>
                      <div style={{ textTransform: 'capitalize' }}>{u.role}</div>
                      <div>{u.id_verified ? <span style={{ fontSize: '12px', fontWeight: 700, padding: '4px 10px', borderRadius: '999px', background: '#DCFCE7', color: '#166534' }}>Verified</span> : <button onClick={() => verifyUser(u.id)} style={{ padding: '5px 12px', borderRadius: '8px', border: '1px solid #DCE4EC', background: '#fff', fontWeight: 700, fontSize: '12px', cursor: 'pointer' }}>Verify</button>}</div>
                    </div>
                  ))
                )}
              </div>
            )}

            
            {dashSection === 'messages' && (
              <div>
                <h2 style={{ fontSize: '24px', margin: '0 0 16px', color: '#10233D' }}>Messages</h2>
                {myMessages.length === 0 ? (
                  <div style={{ color: '#66758A' }}>No messages yet.</div>
                ) : (
                  myMessages.map((m) => (
                    <div key={m.id} style={{ padding: '13px 0', borderTop: '1px solid #DCE4EC', fontSize: '14px' }}>
                      <div style={{ fontSize: '12px', color: '#66758A', marginBottom: '4px' }}>{m.from_id === profile.id ? 'You sent' : 'Received'} · re: {m.properties ? m.properties.title : 'listing'}</div>
                      <div>{m.body}</div>
                    </div>
                  ))
                )}
              </div>
            )}
          </main>
        </div>
      )}

      
      {!showDashboard && !showHowItWorks && (
        <>
          {!(showLogin && !user) && (
          <header style={{
            padding: '28px 0 20px',
            background: 'radial-gradient(circle at 82% 15%, rgba(20,184,166,0.16), transparent 34%), linear-gradient(180deg, #EEFCFA, #F4F7F9)'
          }}>
            <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 20px' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: '#fff', border: '1px solid #BDEEE7', color: '#0F8F83',
                borderRadius: '999px', padding: '6px 12px', fontSize: '12px', fontWeight: 800
              }}>✓ Fraud-risk scored · Kenya-wide</span>
              <h1 style={{ fontSize: 'clamp(26px, 3vw, 36px)', lineHeight: 1.1, margin: '12px 0 8px', color: '#10233D' }}>
                Rent a home you can <span style={{ color: '#0F8F83' }}>actually trust.</span>
              </h1>
              <p style={{ fontSize: '15px', lineHeight: 1.55, color: '#55657A', maxWidth: '620px', margin: 0 }}>
                Every listing gets an automated fraud-risk score from signals like ownership status, price, and location — so you can judge for yourself before you pick up the phone.
              </p>
            </div>
          </header>
          )}

          {!(showLogin && !user) && (
                   <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '32px 20px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h2 style={{ fontSize: '32px', margin: '0 0 6px', color: '#10233D', letterSpacing: '-0.02em' }}>Browse rentals</h2>
              <p style={{ color: '#66758A', margin: 0 }}>
                              {properties.length} listing{properties.length !== 1 ? 's' : ''} · each with an automated fraud-risk score
              </p>
            </div>
            <div style={{ display: 'flex', gap: '6px', background: '#EEF2F6', padding: '5px', borderRadius: '12px' }}>
              <button onClick={() => setViewMode('list')} style={{
                padding: '9px 18px', borderRadius: '9px', fontWeight: 800, fontSize: '13px', border: 'none', cursor: 'pointer',
                background: viewMode === 'list' ? '#fff' : 'transparent', color: viewMode === 'list' ? '#0D1B2A' : '#66758A'
              }}>List</button>
              <button onClick={() => setViewMode('map')} style={{
                padding: '9px 18px', borderRadius: '9px', fontWeight: 800, fontSize: '13px', border: 'none', cursor: 'pointer',
                background: viewMode === 'map' ? '#fff' : 'transparent', color: viewMode === 'map' ? '#0D1B2A' : '#66758A'
              }}>Map</button>
            </div>
          </div>
          )}
                              {!(showLogin && !user) && viewMode === 'map' && <PropertyMap properties={properties} />}

          {showLogin && !user && (
            <div style={{ padding: '60px 20px', display: 'flex', justifyContent: 'center' }}>
              <div style={{
                width: 'min(460px, 100%)', background: '#fff', border: '1px solid #DCE4EC',
                borderRadius: '18px', boxShadow: '0 18px 45px rgba(13,27,42,0.10)', padding: '24px', position: 'relative'
              }}>
                <button onClick={() => setShowLogin(false)} style={{ position: 'absolute', top: '14px', right: '14px', border: '1px solid #DCE4EC', background: '#fff', borderRadius: '9px', width: '32px', height: '32px', fontSize: '16px', cursor: 'pointer', color: '#66758A' }}>×</button>
                <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                  <div style={{ width: '52px', margin: '0 auto' }}><Logo /></div>
                  <h2 style={{ margin: '10px 0 0' }}>{authMode === 'in' ? 'Welcome back' : 'Create your account'}</h2>
                </div>
                <div style={{ display: 'flex', gap: '8px', background: '#EEF2F6', padding: '5px', borderRadius: '12px', marginBottom: '18px' }}>
                  <button onClick={() => setAuthMode('in')} style={{
                    flex: 1, padding: '9px', borderRadius: '9px', fontWeight: 800, fontSize: '13px', border: 'none', cursor: 'pointer',
                    background: authMode === 'in' ? '#fff' : 'transparent', color: authMode === 'in' ? '#0D1B2A' : '#66758A'
                  }}>Sign in</button>
                  <button onClick={() => setAuthMode('up')} style={{
                    flex: 1, padding: '9px', borderRadius: '9px', fontWeight: 800, fontSize: '13px', border: 'none', cursor: 'pointer',
                    background: authMode === 'up' ? '#fff' : 'transparent', color: authMode === 'up' ? '#0D1B2A' : '#66758A'
                  }}>Sign up</button>
                </div>
                {authMode === 'up' && (
                  <>
                    <div style={{ marginBottom: '14px' }}>
                      <label style={{ fontSize: '11px', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#718096', fontWeight: 900 }}>Full name</label>
                      <input value={newName} onChange={(e) => setNewName(e.target.value)}
                        style={{ width: '100%', padding: '11px 12px', border: '1px solid #DCE4EC', borderRadius: '10px', marginTop: '6px' }} />
                    </div>
                    <div style={{ marginBottom: '14px' }}>
                      <label style={{ fontSize: '11px', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#718096', fontWeight: 900 }}>Phone</label>
                      <input value={newPhone} onChange={(e) => setNewPhone(e.target.value)} placeholder="+2547XXXXXXXX"
                        style={{ width: '100%', padding: '11px 12px', border: '1px solid #DCE4EC', borderRadius: '10px', marginTop: '6px' }} />
                    </div>
                                     <div style={{ fontSize: '12px', color: '#66758A', marginBottom: '14px' }}>
                      You're signing up as a tenant. Want to list properties? You can request landlord access after signing in.
                    </div>
                  </>
                )}
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ fontSize: '11px', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#718096', fontWeight: 900 }}>Email</label>
                  <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com"
                    style={{ width: '100%', padding: '11px 12px', border: '1px solid #DCE4EC', borderRadius: '10px', marginTop: '6px' }} />
                </div>
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ fontSize: '11px', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#718096', fontWeight: 900 }}>Password</label>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                    style={{ width: '100%', padding: '11px 12px', border: '1px solid #DCE4EC', borderRadius: '10px', marginTop: '6px' }} />
                </div>
                <button onClick={authMode === 'in' ? signIn : signUp} style={{
                  width: '100%', padding: '12px', borderRadius: '11px', border: 'none',
                  background: 'linear-gradient(135deg,#14B8A6,#0F8F83)', color: '#fff', fontWeight: 800, fontSize: '15px', cursor: 'pointer', marginTop: '6px'
                }}>{authMode === 'in' ? 'Sign in' : 'Create account'}</button>
              </div>
            </div>
          )}

          {!(showLogin && !user) && (
          <>
          <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '20px' }}>
            <div style={{
              background: '#fff', border: '1px solid #DCE4EC', borderRadius: '18px',
              boxShadow: '0 6px 18px rgba(13,27,42,0.07)', padding: '20px'
            }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '11px', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#718096', fontWeight: 900 }}>Keyword</label>
                  <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="e.g. furnished, borehole"
                    style={{ padding: '11px 12px', border: '1px solid #DCE4EC', borderRadius: '10px', background: '#fff' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '11px', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#718096', fontWeight: 900 }}>County</label>
                  <select value={countyFilter} onChange={(e) => setCountyFilter(e.target.value)}
                    style={{ padding: '11px 12px', border: '1px solid #DCE4EC', borderRadius: '10px', background: '#fff' }}>
                    <option value="">Any county</option>
                    {COUNTIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '11px', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#718096', fontWeight: 900 }}>Town</label>
                  <input value={townFilter} onChange={(e) => setTownFilter(e.target.value)} placeholder="e.g. Kilimani"
                    style={{ padding: '11px 12px', border: '1px solid #DCE4EC', borderRadius: '10px', background: '#fff' }} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '11px', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#718096', fontWeight: 900 }}>Type</label>
                  <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}
                    style={{ padding: '11px 12px', border: '1px solid #DCE4EC', borderRadius: '10px', background: '#fff' }}>
                    <option value="">Any type</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Bedsitter">Bedsitter</option>
                    <option value="Maisonette">Maisonette</option>
                    <option value="Bungalow">Bungalow</option>
                    <option value="Standalone House">Standalone House</option>
                    <option value="Townhouse">Townhouse</option>
                    <option value="Commercial Space">Commercial Space</option>
                  </select>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '11px', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#718096', fontWeight: 900 }}>Max rent</label>
                  <select value={maxRent} onChange={(e) => setMaxRent(e.target.value)}
                    style={{ padding: '11px 12px', border: '1px solid #DCE4EC', borderRadius: '10px', background: '#fff' }}>
                    <option value="">Any price</option>
                    <option value="15000">Up to KSh 15,000</option>
                    <option value="30000">Up to KSh 30,000</option>
                    <option value="60000">Up to KSh 60,000</option>
                    <option value="120000">Up to KSh 120,000</option>
                  </select>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '11px', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#718096', fontWeight: 900 }}>Min bedrooms</label>
                  <select value={minBeds} onChange={(e) => setMinBeds(e.target.value)}
                    style={{ padding: '11px 12px', border: '1px solid #DCE4EC', borderRadius: '10px', background: '#fff' }}>
                    <option value="">Any</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                  </select>
                </div>
              </div>
              <div style={{ marginTop: '16px' }}>
                <label style={{ fontSize: '11px', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#718096', fontWeight: 900 }}>Amenities</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
                  {AMENITIES.map((a) => {
                    const on = amenityFilters.includes(a)
                    return (
                      <span key={a} onClick={() => setAmenityFilters(on ? amenityFilters.filter((x) => x !== a) : [...amenityFilters, a])}
                        style={{ cursor: 'pointer', fontSize: '13px', fontWeight: 700, padding: '7px 12px', borderRadius: '999px', border: '1px solid', borderColor: on ? '#14B8A6' : '#DCE4EC', background: on ? '#D5F3EE' : '#fff', color: on ? '#0F8F83' : '#41526A' }}>
                        {a}
                      </span>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
          {viewMode === 'list' && (
          <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {properties.map((p) => {
              const gradients = {
                1: 'linear-gradient(135deg,#BDD9D5,#7C9CAC)',
                2: 'linear-gradient(135deg,#E8C8A2,#C99584)',
                3: 'linear-gradient(135deg,#C7C1EC,#7C89C9)',
                4: 'linear-gradient(135deg,#A7D8C4,#5B9B87)',
                5: 'linear-gradient(135deg,#EBC7C7,#B57D7D)'
              }
              const bg = gradients[p.image_variant] || gradients[1]
              return (
                <div key={p.id} style={{
                  background: '#fff', border: '1px solid #DCE4EC', borderRadius: '16px',
                  boxShadow: '0 4px 14px rgba(13,27,42,0.06)', overflow: 'hidden'
                }}>
                  <div style={{ height: '130px', position: 'relative', background: bg }}>
                    <div style={{
                      position: 'absolute', left: '38%', right: '38%', bottom: '22%', height: '40%',
                      background: 'rgba(255,255,255,0.9)',
                      clipPath: 'polygon(50% 0, 100% 40%, 100% 100%, 0 100%, 0 40%)'
                    }}></div>
                    <div style={{ position: 'absolute', top: '10px', left: '10px', right: '10px', display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{
                        fontSize: '10px', fontWeight: 900, padding: '4px 9px', borderRadius: '999px',
                        background: p.ownership_verified ? '#DCFCE7' : '#EEF2F6',
                        color: p.ownership_verified ? '#166534' : '#475569'
                      }}>{p.ownership_verified ? '✓ Docs on file' : 'No docs'}</span>
                    </div>
                  </div>
                  <div style={{ padding: '14px' }}>
                    <div style={{ fontSize: '18px', fontWeight: 900, color: '#0F8F83' }}>
                      KSh {p.rent ? p.rent.toLocaleString() : '—'}<span style={{ fontSize: '12px', color: '#66758A', fontWeight: 600 }}> / month</span>
                    </div>
                    <div style={{ fontWeight: 800, fontSize: '15px', margin: '6px 0 3px' }}>{p.title}</div>
                    <div style={{ color: '#66758A', fontSize: '13px' }}>{p.town}, {p.county}</div>
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', color: '#66758A', fontSize: '12px', marginTop: '7px' }}>
                      <span>{p.bedrooms ?? '?'} bed</span>
                      <span>{p.bathrooms ?? '?'} bath</span>
                      <span>{p.ptype || 'Property'}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '7px', marginTop: '12px' }}>
                      <div style={{ flex: 1, background: '#F4F7F9', borderRadius: '9px', padding: '8px', textAlign: 'center' }}>
                        <div style={{ fontWeight: 900, fontSize: '14px', color: '#10233D' }}>{p.area ?? '—'}</div>
                        <div style={{ fontSize: '10px', color: '#66758A' }}>Area</div>
                      </div>
                      <div style={{ flex: 1, background: '#F4F7F9', borderRadius: '9px', padding: '8px', textAlign: 'center' }}>
                        <div style={{ fontWeight: 900, fontSize: '14px', color: '#10233D' }}>{ratings[p.id] ? ratings[p.id].toFixed(1) : 'New'}</div>
                        <div style={{ fontSize: '10px', color: '#66758A' }}>Landlord</div>
                      </div>
                      <div style={{ flex: 1, background: '#F4F7F9', borderRadius: '9px', padding: '8px', textAlign: 'center' }}>
                        <div style={{ fontWeight: 900, fontSize: '14px', color: (p.score ?? 0) > 30 ? '#DC2626' : '#0F8F83' }}>{p.score ?? 0}</div>
                        <div style={{ fontSize: '10px', color: '#66758A' }}>Fraud risk</div>
                      </div>
                    </div>
                    <button onClick={() => setReportProperty(p)}
                      style={{ marginTop: '12px', width: '100%', padding: '11px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg,#14B8A6,#0F8F83)', color: '#fff', fontWeight: 800, fontSize: '13px', cursor: 'pointer' }}>
                      View smart report
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
                    )}
          </>
          )}
        </>
      )}

      <footer style={{ background: '#0B1220', color: '#fff', marginTop: '40px', padding: '48px 20px 28px' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '32px' }}>
          <div>
            <div style={{ fontWeight: 900, fontSize: '20px', marginBottom: '12px' }}>Mutu<span style={{ color: '#14B8A6' }}>Rental</span>Link</div>
            <div style={{ color: '#93A1B5', fontSize: '14px', lineHeight: 1.6, maxWidth: '320px' }}>Verified homes, fraud-checked listings, and trusted rental relationships across Kenya.</div>
            <div style={{ fontWeight: 800, fontSize: '14px', marginTop: '16px' }}>+254715230985</div>
            <div style={{ fontWeight: 800, fontSize: '14px' }}>support@muturentlink.co.ke</div>
          </div>
          <div>
            <div style={{ fontWeight: 900, fontSize: '13px', marginBottom: '12px' }}>Tenants</div>
            <div style={{ color: '#93A1B5', fontSize: '14px', lineHeight: 2 }}>Find homes</div>
            <div style={{ color: '#93A1B5', fontSize: '14px', lineHeight: 2 }}>How it works</div>
            <div style={{ color: '#93A1B5', fontSize: '14px', lineHeight: 2 }}>Safety guide</div>
          </div>
          <div>
            <div style={{ fontWeight: 900, fontSize: '13px', marginBottom: '12px' }}>Landlords</div>
            <div style={{ color: '#93A1B5', fontSize: '14px', lineHeight: 2 }}>List a property</div>
            <div style={{ color: '#93A1B5', fontSize: '14px', lineHeight: 2 }}>Verification</div>
            <div style={{ color: '#93A1B5', fontSize: '14px', lineHeight: 2 }}>Pricing</div>
          </div>
          <div>
            <div style={{ fontWeight: 900, fontSize: '13px', marginBottom: '12px' }}>Company</div>
            <div style={{ color: '#93A1B5', fontSize: '14px', lineHeight: 2 }}>About</div>
            <div style={{ color: '#93A1B5', fontSize: '14px', lineHeight: 2 }}>Privacy</div>
            <div style={{ color: '#93A1B5', fontSize: '14px', lineHeight: 2 }}>Terms</div>
          </div>
        </div>
        <div style={{ maxWidth: '1240px', margin: '28px auto 0', paddingTop: '20px', borderTop: '1px solid #1E2A3C', color: '#66758A', fontSize: '13px' }}>© 2026 MutuRentalLink. All rights reserved.</div>
      </footer>
    </div>
  )
}

export default App
