import request from '@/utils/request'

export async function login(userInfo) {
  return {
    data: {
      token: `demo-token-${userInfo.username || 'user'}`
    }
  }
}

export async function getInfo() {
  return {
    user: {
      userName: '管理员',
      avatar: ''
    },
    roles: ['admin'],
    permissions: ['*:*:*']
  }
}

export async function logout() {
  return {
    code: 200
  }
}


export function Registration(data) {
  return request({
    url: '/auth/register',
    method: 'post',
    data
  })
}
