export const MobileMenuComponent = () => {
  return (
    <ul className="lg:flex lg:gap-x-10 max-lg:space-y-3 max-lg:fixed max-lg:bg-white max-lg:w-1/2 max-lg:min-w-[300px] max-lg:top-0 max-lg:left-0 max-lg:p-6 max-lg:h-full max-lg:shadow-md max-lg:overflow-auto z-50">
      <li className="mb-6 hidden max-lg:block">
        <a href="javascript:void(0)">
          <img
            src="https://readymadeui.com/readymadeui.svg"
            alt="logo"
            className="w-36"
          />
        </a>
      </li>
      <li className="max-lg:border-b max-lg:border-gray-300 max-lg:py-3">
        <a
          href="javascript:void(0)"
          className="hover:text-blue-600 text-[15px] font-semibold text-blue-600 block"
        >
          Home
        </a>
      </li>
      <li className="group max-lg:border-b max-lg:border-gray-300 max-lg:py-3 relative">
        <a
          href="javascript:void(0)"
          className="hover:text-blue-700 text-gray-600 text-[15px] font-semibold lg:hover:fill-blue-700 block"
        >
          Pages
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16px"
            height="16px"
            className="ml-1 inline-block fill-current"
            viewBox="0 0 24 24"
          >
            <path
              d="M12 16a1 1 0 0 1-.71-.29l-6-6a1 1 0 0 1 1.42-1.42l5.29 5.3 5.29-5.29a1 1 0 0 1 1.41 1.41l-6 6a1 1 0 0 1-.7.29z"
              data-name="16"
              data-original="#000000"
            />
          </svg>
        </a>
        <ul className="absolute shadow-lg bg-white space-y-3 lg:top-5 max-lg:top-8 -left-6 min-w-[250px] z-50 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-[700px] px-6 group-hover:pb-4 group-hover:pt-6 transition-all duration-500">
          <li className="border-b border-gray-300 py-2">
            <a
              href="javascript:void(0)"
              className="hover:text-blue-700 text-gray-600 text-[15px] font-medium block"
            >
              About
            </a>
          </li>
          <li className="border-b border-gray-300 py-2">
            <a
              href="javascript:void(0)"
              className="hover:text-blue-700 text-gray-600 text-[15px] font-medium block"
            >
              Contact
            </a>
          </li>
          <li className="border-b border-gray-300 py-2">
            <a
              href="javascript:void(0)"
              className="hover:text-blue-700 text-gray-600 text-[15px] font-medium block"
            >
              Login
            </a>
          </li>
          <li className="border-b border-gray-300 py-2">
            <a
              href="javascript:void(0)"
              className="hover:text-blue-700 text-gray-600 text-[15px] font-medium block"
            >
              Sign up
            </a>
          </li>
          <li className="border-b border-gray-300 py-2">
            <a
              href="javascript:void(0)"
              className="hover:text-blue-700 text-gray-600 text-[15px] font-medium block"
            >
              Blog
            </a>
          </li>
        </ul>
      </li>
      <li className="group max-lg:border-b max-lg:border-gray-300 max-lg:py-3 relative">
        <a
          href="javascript:void(0)"
          className="hover:text-blue-700 text-gray-600 text-[15px] font-semibold lg:hover:fill-blue-700 block"
        >
          Blog
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16px"
            height="16px"
            className="ml-1 inline-block fill-current"
            viewBox="0 0 24 24"
          >
            <path
              d="M12 16a1 1 0 0 1-.71-.29l-6-6a1 1 0 0 1 1.42-1.42l5.29 5.3 5.29-5.29a1 1 0 0 1 1.41 1.41l-6 6a1 1 0 0 1-.7.29z"
              data-name="16"
              data-original="#000000"
            />
          </svg>
        </a>
        <ul className="absolute shadow-lg bg-white space-y-3 lg:top-5 max-lg:top-8 -left-6 min-w-[250px] z-50 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-[700px] px-6 group-hover:pb-4 group-hover:pt-6 transition-all duration-500">
          <li className="border-b border-gray-300 py-2">
            <a
              href="javascript:void(0)"
              className="hover:text-blue-700 text-gray-600 text-[15px] font-medium block"
            >
              Foods
            </a>
          </li>
          <li className="border-b border-gray-300 py-2">
            <a
              href="javascript:void(0)"
              className="hover:text-blue-700 text-gray-600 text-[15px] font-medium block"
            >
              Sale
            </a>
          </li>
          <li className="border-b border-gray-300 py-2">
            <a
              href="javascript:void(0)"
              className="hover:text-blue-700 text-gray-600 text-[15px] font-medium block"
            >
              Marketing
            </a>
          </li>
          <li className="border-b border-gray-300 py-2">
            <a
              href="javascript:void(0)"
              className="hover:text-blue-700 text-gray-600 text-[15px] font-medium block"
            >
              Investment
            </a>
          </li>
        </ul>
      </li>
      <li className="max-lg:border-b max-lg:border-gray-300 max-lg:py-3">
        <a
          href="javascript:void(0)"
          className="hover:text-blue-700 text-gray-600 text-[15px] font-semibold block"
        >
          Team
        </a>
      </li>
      <li className="max-lg:border-b max-lg:border-gray-300 max-lg:py-3">
        <a
          href="javascript:void(0)"
          className="hover:text-blue-700 text-gray-600 text-[15px] font-semibold block"
        >
          About
        </a>
      </li>
      <li className="max-lg:border-b max-lg:border-gray-300 max-lg:py-3">
        <a
          href="javascript:void(0)"
          className="hover:text-blue-700 text-gray-600 text-[15px] font-semibold block"
        >
          Contact
        </a>
      </li>
    </ul>
  );
};
