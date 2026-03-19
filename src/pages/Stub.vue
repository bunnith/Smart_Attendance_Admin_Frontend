<template>
  <div class="stub-page">
    <div class="stub-card">
      <div class="stub-icon">🚧</div>
      <h3>Coming Soon</h3>
      <p>This page is ready to be designed.</p>
      <code>{{ $route.path }}</code>
    </div>
  </div>
</template>

<style scoped>
.stub-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 400px;
}
.stub-card {
  background: white;
  border-radius: 12px;
  padding: 48px;
  text-align: center;
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.06);
  border: 1px solid #eef0f6;
}
.stub-icon {
  font-size: 36px;
  margin-bottom: 14px;
}
h3 {
  font-size: 16px;
  font-weight: 700;
  color: #1e2a4a;
  margin: 0 0 8px;
}
p {
  font-size: 13px;
  color: #64748b;
  margin: 0 0 12px;
}
code {
  font-size: 11px;
  background: #f3f5fa;
  padding: 4px 10px;
  border-radius: 6px;
  color: #4557d4;
}
</style>
