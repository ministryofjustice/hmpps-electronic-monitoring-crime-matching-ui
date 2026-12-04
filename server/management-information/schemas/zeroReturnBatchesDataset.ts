import { z } from 'zod/v4'
import { paginatedDtoSchema } from '../../schemas/pagination'

const zeroReturnBatchesSchema = z.object({
  policeForceArea: z.string(),
  batchId: z.string(),
})

const zeroReturnBatchesDatasetSchema = paginatedDtoSchema.extend({
  data: z.array(zeroReturnBatchesSchema),
})

type ZeroReturnBatchesDataset = z.infer<typeof zeroReturnBatchesDatasetSchema>

export { zeroReturnBatchesDatasetSchema, ZeroReturnBatchesDataset }
