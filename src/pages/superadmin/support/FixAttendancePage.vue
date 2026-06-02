<template>
  <div class="p-6 space-y-6">
    <div>
      <h1 class="text-2xl font-bold">Fix Attendance</h1>
      <p class="text-sm opacity-40 mt-0.5">Directly correct an attendance record for any user</p>
    </div>

    <div class="glass-card rounded-2xl p-6 max-w-xl space-y-4">
      <div
        class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-400 leading-relaxed"
      >
        ⚠ Changes are permanent. Your reason will be appended to the attendance record's notes.
      </div>

      <div>
        <label class="block text-xs font-semibold opacity-60 mb-1.5">Attendance Record ID *</label>
        <input
          v-model.number="form.attendance_id"
          type="number"
          required
          placeholder="Record ID from the database"
          class="field"
        />
      </div>
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-semibold opacity-60 mb-1.5">Check-in Time</label>
          <input v-model="form.check_in_time" type="datetime-local" class="field" />
        </div>
        <div>
          <label class="block text-xs font-semibold opacity-60 mb-1.5">Check-out Time</label>
          <input v-model="form.check_out_time" type="datetime-local" class="field" />
        </div>
      </div>
      <div>
        <label class="block text-xs font-semibold opacity-60 mb-1.5">Status</label>
        <select v-model="form.status" class="field">
          <option value="">— No change —</option>
          <option value="present">Present</option>
          <option value="late">Late</option>
          <option value="absent">Absent</option>
        </select>
      </div>
      <div>
        <label class="block text-xs font-semibold opacity-60 mb-1.5">Notes</label>
        <input
          v-model="form.notes"
          type="text"
          placeholder="Additional notes (optional)"
          class="field"
        />
      </div>
      <div>
        <label class="block text-xs font-semibold opacity-60 mb-1.5">Reason for Change *</label>
        <textarea
          v-model="form.reason"
          rows="2"
          required
          placeholder="Why are you fixing this record?"
          class="field resize-none"
        ></textarea>
      </div>

      <p
        v-if="error"
        class="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5"
      >
        {{ error }}
      </p>
      <p
        v-if="successMsg"
        class="text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2.5"
      >
        {{ successMsg }}
      </p>

      <div class="flex items-center justify-end">
        <button
          @click="submit"
          :disabled="!canSubmit || loading"
          class="px-5 py-2 rounded-xl text-sm font-bold bg-violet-500/20 hover:bg-violet-500/30 text-violet-400 border border-violet-500/30 transition disabled:opacity-40"
        >
          {{ loading ? 'Saving…' : 'Fix Attendance' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useSupport } from '@/composables/superadmin/useSupport'

const { loading, error, successMsg, fixAttendance } = useSupport()

const form = ref({
  attendance_id: undefined as number | undefined,
  check_in_time: '',
  check_out_time: '',
  status: '',
  notes: '',
  reason: '',
})

const canSubmit = computed(() => !!form.value.attendance_id && !!form.value.reason.trim())

async function submit() {
  if (!canSubmit.value) return
  const payload: Record<string, unknown> = {
    attendance_id: form.value.attendance_id!,
    reason: form.value.reason,
  }
  if (form.value.check_in_time) payload.check_in_time = form.value.check_in_time
  if (form.value.check_out_time) payload.check_out_time = form.value.check_out_time
  if (form.value.status) payload.status = form.value.status
  if (form.value.notes) payload.notes = form.value.notes

  await fixAttendance(payload as any)
  if (!error.value) {
    form.value = {
      attendance_id: undefined,
      check_in_time: '',
      check_out_time: '',
      status: '',
      notes: '',
      reason: '',
    }
  }
}
</script>

<style scoped>
.field {
  width: 100%;
  border: 1px solid rgb(255 255 255 / 0.1);
  border-radius: 0.75rem;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  transition: all 0.2s ease;
  background-color: rgb(255 255 255 / 0.1);
}

.field:focus {
  outline: none;
  border-color: rgb(167 139 250 / 0.5);
}

.field::placeholder {
  opacity: 0.3;
}
</style>
