<template>
  <el-dialog v-model="visible" title="注册用户" width="520px">
    <el-steps :active="activeStep" finish-status="success" align-center>
      <el-step title="账号信息" />
      <el-step title="选择性别" />
      <el-step title="基本信息" />
    </el-steps>

    <el-form
      ref="formRef"
      class="registration-form"
      label-position="top"
      :model="form"
      :rules="rules"
    >
      <template v-if="activeStep === 0">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="form.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="昵称" prop="nickname">
          <el-input v-model="form.nickname" placeholder="请输入昵称" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input
            v-model="form.password"
            placeholder="请输入密码"
            show-password
            type="password"
          />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="form.email" placeholder="请输入邮箱" />
        </el-form-item>
      </template>

      <template v-else-if="activeStep === 1">
        <el-form-item label="性别" prop="gender">
          <div class="gender-options">
            <div
              class="gender-option gender-option-male"
              :class="{ active: form.gender === 1 }"
              @click="selectGender(1)"
            >
              <span class="gender-symbol">♂</span>
              <span>男</span>
            </div>
            <div
              class="gender-option gender-option-female"
              :class="{ active: form.gender === 2 }"
              @click="selectGender(2)"
            >
              <span class="gender-symbol">♀</span>
              <span>女</span>
            </div>
          </div>
        </el-form-item>
      </template>

      <template v-else>
        <el-form-item label="身高" prop="height">
          <el-input v-model="form.height" placeholder="请输入身高">
            <template #append>cm</template>
          </el-input>
        </el-form-item>
        <el-form-item label="体重" prop="weight">
          <el-input v-model="form.weight" placeholder="请输入体重">
            <template #append>kg</template>
          </el-input>
        </el-form-item>
        <el-form-item label="年龄" prop="age">
          <el-input v-model="form.age" placeholder="请输入年龄">
            <template #append>岁</template>
          </el-input>
        </el-form-item>
      </template>
    </el-form>

    <template #footer>
      <el-button @click="closeDialog">取消</el-button>
      <el-button v-if="activeStep > 0" @click="previousStep">上一步</el-button>
      <el-button type="primary" @click="nextStep">
        {{ activeStep === 2 ? '完成' : '下一步' }}
      </el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { reactive, ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { Registration } from '@/api/login.js'

const visible = defineModel({ type: Boolean, default: false })
const formRef = ref()
const activeStep = ref(0)

const form = reactive({
  username: '',
  password: '',
  nickname: '',
  email: '',
  gender: null,
  height: '',
  weight: '',
  age: ''
})

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 8, message: '密码至少 8 位', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱', trigger: 'blur' }
  ],
  gender: [{ required: true, message: '请选择性别', trigger: 'change' }],
  height: [{ required: true, message: '请输入身高', trigger: 'blur' }],
  weight: [{ required: true, message: '请输入体重', trigger: 'blur' }],
  age: [{ required: true, message: '请输入年龄', trigger: 'blur' }]
}

const stepFields = [
  ['username', 'nickname', 'password', 'email'],
  ['gender'],
  ['height', 'weight', 'age']
]

const previousStep = () => {
  if (activeStep.value > 0) {
    activeStep.value -= 1
  }
}

const selectGender = (gender) => {
  form.gender = gender
  formRef.value?.clearValidate('gender')
}

const nextStep = async () => {
  try {
    await formRef.value.validateField(stepFields[activeStep.value])
  } catch {
    return
  }

  if (activeStep.value < 2) {
    activeStep.value += 1
    return
  }

  if (activeStep.value === 2) {
    try {
      await Registration({
        ...form,
        height: Number(form.height),
        weight: Number(form.weight),
        age: Number(form.age)
      })
      ElMessage.success('注册成功')
    } catch (error) {
      const detail = error.response?.data?.detail
      const message = Array.isArray(detail)
        ? detail.map((item) => item.msg).join('；')
        : detail || '注册失败，请检查填写信息'

      ElMessage.error(message)
      return
    }
  }

  closeDialog()
}

const closeDialog = () => {
  visible.value = false
}

watch(visible, (isVisible) => {
  if (isVisible) {
    activeStep.value = 0
  }
})
</script>

<style scoped>
.registration-form {
  margin-top: 24px;
  min-height: 184px;
}

.gender-options {
  display: flex;
  gap: 16px;
  width: 100%;
}

.gender-option {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 140px;
  border: 1px solid var(--el-border-color);
  border-radius: 8px;
  color: var(--el-text-color-regular);
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s, background-color 0.2s;
}

.gender-option:hover,
.gender-option.active {
  border-color: var(--el-color-primary);
  background-color: var(--el-color-primary-light-9);
  color: var(--el-color-primary);
}

.gender-option-male {
  border-color: #409eff;
  color: #409eff;
}

.gender-option-male:hover,
.gender-option-male.active {
  border-color: #409eff;
  background-color: #ecf5ff;
  color: #409eff;
}

.gender-symbol {
  font-size: 56px;
  line-height: 1;
  margin-bottom: 12px;
}

.gender-option-female {
  border-color: #f56c9a;
  color: #f56c9a;
}

.gender-option-female:hover,
.gender-option-female.active {
  border-color: #f56c9a;
  background-color: #fff0f6;
  color: #f56c9a;
}
</style>
