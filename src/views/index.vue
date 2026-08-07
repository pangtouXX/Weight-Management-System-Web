<template>
  <div class="dashboard">
    <el-card class="stat-card" shadow="never">
      <el-statistic title="当前体重" :value="68.5" suffix="kg" />
      <small>较上周 -0.8 kg</small>
    </el-card>

    <el-card class="stat-card" shadow="never">
      <el-statistic title="BMI" :value="22.4" />
      <small>标准范围</small>
    </el-card>

    <el-card class="stat-card" shadow="never">
      <el-statistic title="本周记录" :value="5" suffix="次" />
      <small>继续保持</small>
    </el-card>
  </div>
</template>
