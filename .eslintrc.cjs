// import js from '@eslint/js'
// import globals from 'globals'
// import reactHooks from 'eslint-plugin-react-hooks'
// import reactRefresh from 'eslint-plugin-react-refresh'
// import { defineConfig, globalIgnores } from 'eslint/config'

// export default defineConfig([
//   globalIgnores(['dist']),
//   {
//     files: ['**/*.{js,jsx}'],
//     extends: [
//       js.configs.recommended,
//       reactHooks.configs.flat.recommended,
//       reactRefresh.configs.vite,
//     ],
//     languageOptions: {
//       ecmaVersion: 2020,
//       globals: globals.browser,
//       parserOptions: {
//         ecmaVersion: 'latest',
//         ecmaFeatures: { jsx: true },
//         sourceType: 'module',
//       },
//     },
//     rules: {
//       'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
//     },
//   },
// ])
//copy code config từ trungQuandev
// Updated by trungquandev.com's author on May 13 2023
// Sample Eslint config for React project
// module.exports = {
//   env: { browser: true, es2020: true, node: true },
//   extends: [
//     'eslint:recommended',
//     'plugin:react/recommended',
//     'plugin:react/jsx-runtime',
//     'plugin:react-hooks/recommended'
//   ],
//   parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
//   settings: { react: { version: '18.2' } },
//   plugins: [
//     'react',
//     'react-hooks',
//     'react-refresh'
//   ],
//   rules: {
//     'react-refresh/only-export-components': 'warn',
//     'react-hooks/rules-of-hooks': 'error',
//     'react-hooks/exhaustive-deps': 'warn',
//     'react/prop-types': 0,
//     'react/display-name': 0,

//     'no-console': 1, // console log thường không đưa ra khi chạy thực tế = true nghĩa là báo lỗi khi dùng console log 
//     'no-lonely-if': 1, // nghĩa là báo lỗi khi else rồi if liền thay vì dùng luôn else if
//     'no-unused-vars': 1,
//     'no-trailing-spaces': 1,
//     'no-multi-spaces': 1,
//     'no-multiple-empty-lines': 1,
//     'space-before-blocks': ['error', 'always'],
//     'object-curly-spacing': [1, 'always'],
//     'indent': ['warn', 2],
//     'semi': [1, 'never'],
//     'quotes': ['error', 'single'], // string chỉ dùng '' không dùng ""
//     'array-bracket-spacing': 1,
//     'linebreak-style': 0,
//     'no-unexpected-multiline': 'warn',
//     'keyword-spacing': 1,
//     'comma-dangle': 1,
//     'comma-spacing': 1,
//     'arrow-spacing': 1
//   }
// }


module.exports = {
  // Khai báo môi trường chạy code
  env: {
    browser: true,   // Cho phép dùng biến global của trình duyệt (window, document,...)
    es2020: true,    // Hỗ trợ cú pháp ES2020
    node: true       // Cho phép dùng môi trường Node.js (require, module,...)
  },

  // Kế thừa các bộ rule có sẵn
  extends: [
    'eslint:recommended',              // Bộ rule chuẩn của ESLint
    'plugin:react/recommended',        // Rule khuyến nghị cho React
    'plugin:react/jsx-runtime',        // Hỗ trợ JSX runtime mới (React 17+)
    'plugin:react-hooks/recommended'   // Rule cho React Hooks
  ],

  // Cấu hình parser (cách ESLint đọc code)
  parserOptions: {
    ecmaVersion: 'latest',   // Dùng phiên bản JS mới nhất
    sourceType: 'module'     // Cho phép dùng import/export
  },

  // Cấu hình riêng cho React
  settings: {
    react: {
      version: '18.2' // Khai báo version React để ESLint check đúng
    }
  },

  // Khai báo các plugin sử dụng
  plugins: [
    'react',         // Plugin cho React
    'react-hooks',   // Plugin cho Hooks
    'react-refresh'  // Plugin cho hot reload (Vite, Fast Refresh)
  ],

  // Các rule tuỳ chỉnh
  rules: {
    //thêm rules của MUI kiểu import, không dùng {} và đi vào đường dẫn 3 levels
     'no-restricted-imports': [
      'error',
      {
        patterns: ['^@mui/[^/]+$'] // sửa lại chỗ này rồi reload window lại
      }
    ],

    // Chỉ cho phép export component để hỗ trợ Fast Refresh
    'react-refresh/only-export-components': 'warn',

    // Bắt buộc tuân thủ luật Hooks (không gọi trong if, loop,...)
    'react-hooks/rules-of-hooks': 'error',

    // Cảnh báo thiếu dependency trong useEffect, useMemo,...
    'react-hooks/exhaustive-deps': 'warn',

    // Tắt kiểm tra prop-types (vì thường dùng TypeScript hoặc không dùng)
    'react/prop-types': 0,

    // Tắt yêu cầu displayName cho component
    'react/display-name': 0,

    // Cảnh báo khi dùng console.log (nên hạn chế khi production)
    'no-console': 1,

    // Không cho dùng if đơn lẻ trong else (bắt dùng else if)
    'no-lonely-if': 1,

    // Cảnh báo biến khai báo nhưng không dùng
    'no-unused-vars': 1,

    // Không cho có khoảng trắng thừa cuối dòng
    'no-trailing-spaces': 1,

    // Không cho có nhiều khoảng trắng liền nhau
    'no-multi-spaces': 1,

    // Không cho nhiều dòng trống liên tiếp
    'no-multiple-empty-lines': 1,

    // Bắt buộc có space trước dấu {
    'space-before-blocks': ['error', 'always'],

    // Bắt buộc có space trong object: { a: 1 }
    'object-curly-spacing': [1, 'always'],

    // Cảnh báo nếu indent không đúng 2 spaces
    'indent': ['warn', 2],

    // Không dùng dấu ; ở cuối dòng
    'semi': [1, 'never'],

    // Chỉ cho phép dùng dấu ' ' cho string
    'quotes': ['error', 'single'],

    // Khoảng trắng trong array: [ 1, 2 ]
    'array-bracket-spacing': 1,

    // Tắt kiểm tra xuống dòng Windows/Linux
    'linebreak-style': 0,

    // Cảnh báo lỗi xuống dòng gây hiểu nhầm
    'no-unexpected-multiline': 'warn',

    // Khoảng trắng quanh keyword (if, for, while,...)
    'keyword-spacing': 1,

    // Cảnh báo dấu phẩy thừa cuối dòng
    'comma-dangle': 1,

    // Khoảng trắng sau dấu phẩy
    'comma-spacing': 1,

    // Khoảng trắng quanh dấu =>
    'arrow-spacing': 1
  }
} // dùng hoàn toàn trong dự án thực tế, có 1 chuẩn chung khi code

// https://github.com/trungquandev/trungquandev-public-utilities-algorithms/tree/main/02-sample-eslint-config-for-react-project
// dùng file cjs