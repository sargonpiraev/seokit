import * as actionsystem from '@sargonpiraev/shared/pulumi-actionsystem'

export const system = new actionsystem.ActionSystem('seokit', {
  name: 'seokit',
  category: 'work',
  github: {
    owner: 'sargonpiraev',
    repository: 'seokit',
  },
  task: {
    provider: 'google-tasks',
    kind: 'task-list',
    mode: 'create',
  },
})
