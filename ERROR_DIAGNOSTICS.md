# 🔴 Backend API Errors - Diagnostic Report

## Errors Detected

### 1. **Permission Denied for school_profiles Table (Code 42501)**

```
Error: {'message': 'permission denied for table school_profiles', 'code': '42501'}
```

**Root Cause:** Supabase Row Level Security (RLS) policy is missing or not configured correctly for `school_profiles` table.

**Solution:** Enable RLS and add proper policies in Supabase:

1. Go to Supabase Dashboard → Tables → `school_profiles`
2. Enable RLS (Row Level Security)
3. Add policies:
   - **SELECT**: Allow users to select their own profiles
   - **INSERT**: Allow users to create profiles
   - **UPDATE**: Allow users to update their own profiles
   - **DELETE**: Allow users to delete their own profiles

**Policy SQL:**

```sql
-- SELECT Policy
CREATE POLICY "Users can select own school profiles" ON school_profiles
FOR SELECT USING (auth.uid() = user_id);

-- INSERT Policy
CREATE POLICY "Users can insert own school profiles" ON school_profiles
FOR INSERT WITH CHECK (auth.uid() = user_id);

-- UPDATE Policy
CREATE POLICY "Users can update own school profiles" ON school_profiles
FOR UPDATE USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- DELETE Policy
CREATE POLICY "Users can delete own school profiles" ON school_profiles
FOR DELETE USING (auth.uid() = user_id);
```

---

### 2. **API Error 500 - Generating Slides**

```
Error: API error: 500
```

**Root Cause:** N8N webhook URL configuration issue in `Backend/app/rag/CreateSlidesAI.py`

**Issue Found:** Line 40 was incorrectly using `os.getenv()` with the URL as the first argument instead of using it as default:

```python
# ❌ WRONG
self.webhook_url = webhook_url or os.getenv(
    "https://brennovic08.app.n8n.cloud/webhook/CriadorDeSlide"  # URL padrão
)

# ✅ FIXED
self.webhook_url = webhook_url or os.getenv(
    "N8N_SLIDES_WEBHOOK_URL",
    "https://brennovic08.app.n8n.cloud/webhook/CriadorDeSlide"
)
```

**Status:** ✅ **FIXED** - Code corrected in `CreateSlidesAI.py`

---

### 3. **Frontend Data Flow Issues**

The frontend is calling the N8N webhook **directly** via `api.ts`:

```typescript
const N8N_WEBHOOK_URL =
  "https://brennovic08.app.n8n.cloud/webhook/CriadorDeSlide";
```

**Problem:** The backend endpoint `/generate-slides` exists but the frontend bypasses it.

**Recommendation:**

- Use backend endpoint: `POST /api/v1/generate-slides`
- This adds authentication layer + error handling

**Current Flow:**

```
Frontend → N8N Webhook (direct)
```

**Recommended Flow:**

```
Frontend → Backend /api/v1/generate-slides → N8N Webhook
```

---

## ✅ Fixed Issues

- ✅ `CreateSlidesAI.py` line 40: N8N webhook URL configuration

---

## 🔧 Required Fixes (Immediate Actions)

1. **Supabase RLS Setup** (Critical)
   - [ ] Enable RLS on `school_profiles` table
   - [ ] Add SELECT/INSERT/UPDATE/DELETE policies

2. **Environment Variables**
   - [ ] Add `N8N_SLIDES_WEBHOOK_URL` to `.env` (optional, has fallback)
   - [ ] Verify all Supabase credentials are set

3. **Test Endpoints** (Optional but recommended)
   - [ ] Test `/api/v1/school-profiles/` to confirm RLS works
   - [ ] Test `/api/v1/generate-slides` with backend endpoint

---

## 📋 Checklist

```
Database & Auth:
- [ ] Supabase RLS enabled on school_profiles
- [ ] RLS policies created for user_id matching
- [ ] Verify Supabase credentials in .env

Backend:
- [ ] N8N webhook URL correct
- [x] CreateSlidesAI.py fixed

Frontend:
- [ ] (Optional) Update api.ts to use backend endpoint
- [ ] (Optional) Add error handling for 500s

Testing:
- [ ] Attempt to load school profiles
- [ ] Attempt to generate slides
- [ ] Check browser console for errors
```

---

## 🚀 Next Steps

1. **Fix Supabase RLS** - This is blocking school_profiles access
2. **Test school_profiles endpoint** - Should return user's profiles
3. **Test generate-slides endpoint** - Should return presentation structure
4. **Verify N8N webhook** - Check if webhook is active and responding

If issues persist after RLS setup, check N8N webhook status and logs.
