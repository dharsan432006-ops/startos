# Unused Code

## Unused Dependencies

### apps/api (in package.json, never imported)
| Package | Purpose | Unused Since |
|---------|---------|-------------|
| `bullmq` | Background job queue | Always |
| `mammoth` | .docx file parsing | Always |
| `multer` | File upload handling | Always |
| `nodemailer` | Email sending | Always |
| `pdf-parse` | PDF file parsing | Always |
| `qrcode` | QR code generation | Always |
| `sharp` | Image processing | Always |
| `speakeasy` | Two-factor auth | Always |
| `swagger-jsdoc` | API documentation generation | Always |
| `swagger-ui-express` | API documentation UI | Always |

### apps/web (never imported — checked all pages)
- `@types/node` — dev dependency, used for Node.js types in web context (Next.js provides these)

## Unused Code in Source

1. **AI initialization result** — `apps/api/src/index.ts` line: `const ai = initializeAI()` — result never referenced.

2. **Redis client** — `apps/api/src/index.ts` creates Redis client, stores in variable, never used afterward.

3. **Command palette component** — `apps/web/src/components/dashboard/command-palette.tsx` — not imported anywhere.

4. **Socket.io server** — `apps/api/src/index.ts` creates Socket.io server, handles connection, but no client connects and no events are emitted.

5. **TanStack Query** — `query-provider.tsx` wraps the app but no `useQuery` or `useMutation` exists.

6. **Toast component** — `packages/ui/src/toast.tsx` — empty file, no exports.

7. **Unused validate middleware** — Only used in auth routes. Chat, analysis, and workspace routes use `authenticate` but skip `validate`.

## Unused Imports

- `apps/web/src/app/dashboard/layout.tsx` imports `Toaster` from `sonner` (already in root providers)
- Multiple landing page components may have unused imports from refactoring (server component conversion)
