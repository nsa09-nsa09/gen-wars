<script setup lang="ts">
import { COMPARE_MATRIX, GENERATIONS } from '../../data/generations'
</script>

<template>
  <section id="matrix" class="section">
    <header class="section__head">
      <p class="kicker">cross reference</p>
      <h2 class="section__title display">The same question,&#10;asked four times</h2>
      <p class="section__lead">
        Read it across a row: the answer degrades in one direction, and it is not the direction anyone
        was promised.
      </p>
    </header>

    <div v-reveal class="table__scroll glass-strong">
      <table class="table">
        <thead>
          <tr>
            <th class="table__metric">Metric</th>
            <th v-for="gen in GENERATIONS" :key="gen.id" class="table__gen">
              <span class="table__name display">{{ gen.name }}</span>
              <span class="table__years">{{ gen.years }}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in COMPARE_MATRIX" :key="row.label">
            <th class="table__metric" scope="row">
              {{ row.label }}
              <span v-if="row.note" class="table__note">{{ row.note }}</span>
            </th>
            <td
              v-for="gen in GENERATIONS"
              :key="gen.id"
              :class="{ 'table__cell--flag': row.worst === gen.id }"
            >
              {{ row.values[gen.id] }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <p class="table__legend">
      <span class="table__flag">▮</span> flagged = the generation carrying the cost of that row
    </p>
  </section>
</template>

<style scoped>
.table__scroll {
  overflow-x: auto;
  border-radius: var(--r-lg);
}

.table {
  width: 100%;
  min-width: 900px;
  border-collapse: collapse;
}

.table th,
.table td {
  padding: clamp(13px, 1.4vw, 20px);
  text-align: left;
  border-bottom: 1px solid rgba(150, 130, 90, 0.16);
  border-right: 1px solid rgba(150, 130, 90, 0.12);
}

.table th:last-child,
.table td:last-child {
  border-right: none;
}

.table tbody tr:last-child th,
.table tbody tr:last-child td {
  border-bottom: none;
}

.table tbody tr:hover td,
.table tbody tr:hover th {
  background: rgba(255, 255, 255, 0.45);
}

thead th {
  background: rgba(255, 255, 255, 0.55);
  vertical-align: bottom;
}

.table__gen {
  width: 18%;
}

.table__name {
  display: block;
  font-family: var(--font-display);
  font-size: clamp(18px, 1.8vw, 26px);
  color: var(--ink);
  text-shadow: var(--glow-amber);
}

.table__years {
  display: block;
  margin-top: 4px;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.18em;
  color: var(--muted);
}

.table__metric {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
  background: rgba(255, 255, 255, 0.3);
}

.table__note {
  display: block;
  margin-top: 5px;
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 0.1em;
  text-transform: none;
  color: rgba(124, 118, 107, 0.75);
}

.table td {
  font-size: clamp(14px, 1.15vw, 17px);
  font-weight: 500;
  color: var(--ink);
}

.table__cell--flag {
  color: var(--accent);
  background: rgba(245, 179, 31, 0.08);
  box-shadow: inset 3px 0 0 var(--accent);
  text-shadow: var(--glow-amber);
}

.table__legend {
  margin: 16px 0 0;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
}

.table__flag {
  color: var(--accent-deep);
}
</style>
