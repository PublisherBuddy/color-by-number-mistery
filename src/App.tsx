import { AnimatePresence, motion } from 'framer-motion'
import { Toaster, toast } from 'sonner'
import { Palette } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/stores/appStore'
import { fadeVariants, slideUpVariants, springTransition } from '@/lib/animations'

function App() {
  const { isLoading, setLoading } = useAppStore()

  const handleToast = () => {
    toast.success('All technologies working!', {
      description: 'React 19, Tailwind, Zustand, Framer Motion, and Sonner are configured correctly.',
    })
  }

  const handleToggleLoading = () => {
    setLoading(!isLoading)
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        className="min-h-screen bg-background p-8"
        variants={fadeVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
      >
        <motion.div
          className="mx-auto max-w-2xl space-y-8"
          variants={slideUpVariants}
          initial="hidden"
          animate="visible"
          transition={{ ...springTransition, delay: 0.1 }}
        >
          {/* Header */}
          <div className="flex items-center gap-3">
            <Palette className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">
              Color by Number
            </h1>
          </div>

          {/* Status Card */}
          <motion.div
            className="rounded-lg border bg-card p-6 shadow-sm"
            whileHover={{ scale: 1.01 }}
            transition={springTransition}
          >
            <h2 className="mb-4 text-lg font-semibold text-card-foreground">
              Tech Stack Verification
            </h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>React 19.x with TypeScript</li>
              <li>Vite 7.x build tool</li>
              <li>Tailwind CSS 4.x styling</li>
              <li>shadcn/ui components (Radix-based)</li>
              <li>Zustand 5.x state management</li>
              <li>Framer Motion animations</li>
              <li>Lucide React icons</li>
              <li>Sonner toast notifications</li>
              <li>Zod schema validation</li>
              <li>jsPDF generation</li>
            </ul>
          </motion.div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button onClick={handleToast}>
              Test Toast Notification
            </Button>

            <Button variant="outline" onClick={handleToggleLoading}>
              {isLoading ? 'Loading...' : 'Toggle Loading State'}
            </Button>

            <Button variant="secondary">
              Secondary Button
            </Button>

            <Button variant="destructive">
              Destructive
            </Button>

            <Button variant="ghost">
              Ghost
            </Button>
          </div>

          {/* Zustand State Display */}
          <div className="rounded-lg border bg-muted/50 p-4">
            <p className="text-sm text-muted-foreground">
              Zustand Store State: <code className="text-foreground">isLoading = {String(isLoading)}</code>
            </p>
          </div>
        </motion.div>

        {/* Sonner Toaster */}
        <Toaster richColors position="bottom-right" />
      </motion.div>
    </AnimatePresence>
  )
}

export default App
