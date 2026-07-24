# Fix Checklist

## Frontend
- [ ] 1. Fix `frontend/package.json` - Update dependency versions (framer-motion v11, react-dropzone, React 19)
- [ ] 2. Fix `frontend/src/pages/ResumeUploadPage.tsx` - Rename component from `ResomeUploadPage` to `ResumeUploadPage`
- [ ] 3. Fix `frontend/src/pages/ResumeAnalysisPage.tsx` - Convert URL param from string to number
- [ ] 4. Fix `frontend/src/pages/JobMatchPage.tsx` - Fix API mutation params and select options
- [ ] 5. Fix `frontend/src/pages/ATSScorePage.tsx` - Fix select value type handling

## Backend
- [ ] 6. Fix `backend/requirements.txt` - Remove malicious `cors==1.0.1` package

## Verification
- [ ] 7. Run `npm install` - must succeed
- [ ] 8. Run `npm run build` - must succeed
- [ ] 9. Run `npx tsc --noEmit` - must have 0 errors
- [ ] 10. Verify backend imports work

