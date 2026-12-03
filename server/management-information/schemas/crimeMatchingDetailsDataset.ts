import { z } from 'zod/v4'
import { paginatedDtoSchema } from '../../schemas/pagination'

const crimeMatchingDetailsSchema = z.object({
  quarter: z.string(),
  batchIngestionDate: z.string().datetime({ offset: true }),
  policeForceArea: z.string(),
  batchId: z.string(),
  crimeReference: z.string(),
  crimeType: z.string(),
  crimeDescription: z.string(),
  emsId: z.string(),
  fullName: z.string(),
})

const crimeMatchingDetailsDatasetSchema = paginatedDtoSchema.extend({
  data: z.array(crimeMatchingDetailsSchema),
})

type CrimeMatchingDetailsDataset = z.infer<typeof crimeMatchingDetailsDatasetSchema>

export { crimeMatchingDetailsDatasetSchema, CrimeMatchingDetailsDataset }
