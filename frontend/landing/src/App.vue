<template>
  <div
    class="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-6">
    <div class="max-w-5xl w-full">
      <!-- Main Card -->
      <div class="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
        <!-- Header -->
        <div class="text-center mb-12">
          <div
            class="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl mb-6 shadow-lg">
            <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
          </div>
          <h1
            class="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-3">
            เลือกระบบที่ต้องการเข้าใช้งาน
          </h1>
          <p class="text-gray-500 text-lg">กรุณาเลือกแพลตฟอร์มที่คุณต้องการใช้งาน</p>
        </div>

        <!-- Table -->
        <div class="overflow-x-auto">
          <table class="w-full border-collapse">
            <thead>
              <tr class="bg-gradient-to-r from-blue-50 to-indigo-50">
                <th class="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-b-2 border-indigo-200">
                  ชื่อระบบ
                </th>
                <th class="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-b-2 border-indigo-200">
                  คำอธิบาย
                </th>
                <th class="px-6 py-4 text-center text-sm font-semibold text-gray-700 border-b-2 border-indigo-200">
                  สถานะ
                </th>
                <th class="px-6 py-4 text-center text-sm font-semibold text-gray-700 border-b-2 border-indigo-200">
                  การดำเนินการ
                </th>
              </tr>
            </thead>
            <tbody>
              <!-- Web 1 -->
              <tr class="hover:bg-blue-50 transition-colors duration-200 group">
                <td class="px-6 py-5 border-b border-gray-200">
                  <div class="flex items-center">
                    <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                      <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                      <p class="text-base font-semibold text-gray-800">เว็บ 1</p>
                      <p class="text-xs text-gray-500">Admin Panel</p>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-5 border-b border-gray-200">
                  <p class="text-sm text-gray-600">แพลตฟอร์มหลักสำหรับผู้ใช้งาน</p>
                </td>
                <td class="px-6 py-5 border-b border-gray-200 text-center">
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    <span class="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    พร้อมใช้งาน
                  </span>
                </td>
                <td class="px-6 py-5 border-b border-gray-200 text-center">
                  <button @click="goTo('web1')"
                    class="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-sm font-medium rounded-lg transition-all duration-200 hover:shadow-lg group-hover:scale-105">
                    เข้าสู่ระบบ
                    <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </td>
              </tr>

              <!-- Web 2 -->
              <tr class="hover:bg-purple-50 transition-colors duration-200 group">
                <td class="px-6 py-5 border-b border-gray-200">
                  <div class="flex items-center">
                    <div class="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                      <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                    </div>
                    <div>
                      <p class="text-base font-semibold text-gray-800">เว็บ 2</p>
                      <p class="text-xs text-gray-500">Management System</p>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-5 border-b border-gray-200">
                  <p class="text-sm text-gray-600">แพลตฟอร์มสำหรับผู้ดูแลระบบ</p>
                </td>
                <td class="px-6 py-5 border-b border-gray-200 text-center">
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    <span class="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    พร้อมใช้งาน
                  </span>
                </td>
                <td class="px-6 py-5 border-b border-gray-200 text-center">
                  <button @click="goTo('web2')"
                    class="inline-flex items-center px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white text-sm font-medium rounded-lg transition-all duration-200 hover:shadow-lg group-hover:scale-105">
                    เข้าสู่ระบบ
                    <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </td>
              </tr>

              <!-- Web 3 -->
              <tr class="hover:bg-emerald-50 transition-colors duration-200 group">
                <td class="px-6 py-5 border-b border-gray-200">
                  <div class="flex items-center">
                    <div class="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center mr-3">
                      <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <div>
                      <p class="text-base font-semibold text-gray-800">เว็บ 3</p>
                      <p class="text-xs text-gray-500">Analytics Dashboard</p>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-5 border-b border-gray-200">
                  <p class="text-sm text-gray-600">แพลตฟอร์มสำหรับวิเคราะห์ข้อมูล</p>
                </td>
                <td class="px-6 py-5 border-b border-gray-200 text-center">
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    <span class="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    พร้อมใช้งาน
                  </span>
                </td>
                <td class="px-6 py-5 border-b border-gray-200 text-center">
                  <button @click="goTo('web3')"
                    class="inline-flex items-center px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-sm font-medium rounded-lg transition-all duration-200 hover:shadow-lg group-hover:scale-105">
                    เข้าสู่ระบบ
                    <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </td>
              </tr>

              <!-- Web 4 -->
              <tr class="hover:bg-orange-50 transition-colors duration-200 group">
                <td class="px-6 py-5 border-b border-gray-200">
                  <div class="flex items-center">
                    <div class="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mr-3">
                      <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                    </div>
                    <div>
                      <p class="text-base font-semibold text-gray-800">เว็บ 4</p>
                      <p class="text-xs text-gray-500">Shop Management</p>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-5 border-b border-gray-200">
                  <p class="text-sm text-gray-600">แพลตฟอร์มสำหรับจัดการร้านค้า</p>
                </td>
                <td class="px-6 py-5 border-b border-gray-200 text-center">
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                    <span class="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                    บำรุงรักษา
                  </span>
                </td>
                <td class="px-6 py-5 border-b border-gray-200 text-center">
                  <button @click="goTo('web4')"
                    class="inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white text-sm font-medium rounded-lg transition-all duration-200 hover:shadow-lg group-hover:scale-105">
                    เข้าสู่ระบบ
                    <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Footer -->
        <div class="mt-10 pt-8 border-t border-gray-100 text-center">
          <p class="text-gray-400 text-sm">© 2024 Multi-Site Platform. All rights reserved.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
function goTo(prefix: string) {
  window.location.href = `/${prefix}/home`
}
</script>