'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { usePitchDecks, useUploadPitchDeck, useAnalyzePitchDeck, useDeletePitchDeck } from '@/lib/hooks/usePitchDoctor'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, Button, Badge, Skeleton, EmptyState } from '@startos/ui'
import { FileText, Upload, Sparkles, Trash2, Clock, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react'
import { toast } from 'sonner'

const STATUS_COLORS: Record<string, string> = {
  UPLOADED: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
  PROCESSING: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
  COMPLETED: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
  FAILED: 'bg-red-500/10 text-red-600 border-red-500/20',
  PENDING: 'bg-gray-500/10 text-gray-600 border-gray-500/20',
}

export default function PitchDoctorPage() {
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { data: decks, isLoading, error } = usePitchDecks()
  const uploadMutation = useUploadPitchDeck()
  const analyzeMutation = useAnalyzePitchDeck()
  const deleteMutation = useDeletePitchDeck()

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.type !== 'application/pdf') {
      toast.error('Please upload a PDF file')
      return
    }

    if (file.size > 20 * 1024 * 1024) {
      toast.error('File size must be under 20MB')
      return
    }

    setUploading(true)
    try {
      const result = await uploadMutation.mutateAsync(file)
      toast.success('Deck uploaded successfully')
      analyzeMutation.mutate({ deckId: result.deckId })
    } catch {
      toast.error('Failed to upload deck')
    } finally {
      setUploading(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleDelete = async (deckId: string) => {
    if (!confirm('Delete this pitch deck and all its analyses?')) return
    try {
      await deleteMutation.mutateAsync(deckId)
      toast.success('Deck deleted')
    } catch {
      toast.error('Failed to delete deck')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 shadow-lg shadow-orange-500/20">
            <FileText className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-semibold">PitchDoctor</h1>
            <p className="text-sm text-gray-500">Upload and analyze your pitch deck with AI</p>
          </div>
        </div>
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleUpload}
            className="hidden"
          />
          <Button
            variant="gradient"
            size="sm"
            leftIcon={<Upload className="h-4 w-4" />}
            loading={uploading}
            onClick={() => fileInputRef.current?.click()}
          >
            Upload Deck
          </Button>
        </div>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-48 w-full" />
          ))}
        </div>
      )}

      {error && (
        <EmptyState
          icon={<AlertCircle className="h-12 w-12 text-red-400" />}
          title="Failed to load pitch decks"
          description="There was an error loading your decks. Please try again."
        />
      )}

      {!isLoading && !error && decks && decks.length === 0 && (
        <EmptyState
          icon={<FileText className="h-12 w-12 text-gray-400" />}
          title="No pitch decks yet"
          description="Upload your first pitch deck to get AI-powered analysis and feedback."
          action={
            <Button
              variant="gradient"
              onClick={() => fileInputRef.current?.click()}
              leftIcon={<Upload className="h-4 w-4" />}
            >
              Upload Your First Deck
            </Button>
          }
        />
      )}

      {decks && decks.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {decks.map((deck) => {
            const latestAnalysis = deck.analyses?.[0]
            return (
              <Card key={deck.id} hover className="h-full">
                <CardHeader className="flex-row items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <CardTitle className="truncate">{deck.name}</CardTitle>
                      <Badge
                        variant="outline"
                        size="sm"
                        className={STATUS_COLORS[deck.status] || ''}
                      >
                        {deck.status}
                      </Badge>
                    </div>
                    <CardDescription>
                      {deck.slideCount ? `${deck.slideCount} slides` : ''}
                      {deck.fileSize ? ` · ${(deck.fileSize / 1024 / 1024).toFixed(1)} MB` : ''}
                    </CardDescription>
                  </div>
                  {latestAnalysis?.overallScore != null && (
                    <div className="flex items-center gap-1 shrink-0 ml-3">
                      <span className="text-lg font-bold text-indigo-600">
                        {latestAnalysis.overallScore}
                      </span>
                      <span className="text-xs text-gray-400">/100</span>
                    </div>
                  )}
                </CardHeader>
                <CardContent>
                  {latestAnalysis ? (
                    <div className="space-y-3">
                      {latestAnalysis.summary && (
                        <p className="text-sm text-gray-600 line-clamp-2">{latestAnalysis.summary}</p>
                      )}
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Clock className="h-3 w-3" />
                        {new Date(latestAnalysis.createdAt).toLocaleDateString()}
                        {latestAnalysis.aiModel && (
                          <>
                            <span>·</span>
                            <span>via {latestAnalysis.aiModel}</span>
                          </>
                        )}
                      </div>
                      <div className="flex gap-2 pt-2">
                        <Link href={`/dashboard/pitch-doctor/analysis/${latestAnalysis.id}`}>
                          <Button variant="primary" size="sm" rightIcon={<ArrowRight className="h-3 w-3" />}>
                            View Analysis
                          </Button>
                        </Link>
                        {deck.status === 'FAILED' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => analyzeMutation.mutate({ deckId: deck.id })}
                            leftIcon={<Sparkles className="h-3 w-3" />}
                          >
                            Retry
                          </Button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-sm text-gray-500">
                        {deck.status === 'UPLOADED' ? 'Ready for analysis' :
                         deck.status === 'PROCESSING' ? 'Analysis in progress...' :
                         deck.status === 'FAILED' ? 'Analysis failed' :
                         'Waiting...'}
                      </p>
                      <div className="flex gap-2">
                        {(deck.status === 'UPLOADED' || deck.status === 'FAILED') && (
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => analyzeMutation.mutate({ deckId: deck.id })}
                            leftIcon={<Sparkles className="h-3 w-3" />}
                            loading={analyzeMutation.isPending}
                          >
                            Analyze
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(deck.id)}
                          leftIcon={<Trash2 className="h-3 w-3 text-red-400" />}
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {decks && decks.length > 0 && (
        <div className="flex justify-center">
          <Link href="/dashboard/pitch-doctor/history">
            <Button variant="outline" leftIcon={<Clock className="h-4 w-4" />}>
              View Full History
            </Button>
          </Link>
        </div>
      )}
    </div>
  )
}
