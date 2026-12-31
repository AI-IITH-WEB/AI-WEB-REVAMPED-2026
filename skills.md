# Skills and Development Guidelines
## AI Department Website – IIT Hyderabad

## 1. Project Objective

Develop and maintain a modern, professional, responsive, and user-friendly website for the Department of Artificial Intelligence, Indian Institute of Technology Hyderabad (IIT Hyderabad).

The website should provide clear information about the department, faculty members, research activities, academic programmes, news, events, and other departmental activities.

All development activities must follow the guidelines specified in this document.

## 2. Project Structure and File Organization

- Maintain a clean, modular, and hierarchical project directory structure.
- Organize files into appropriate directories and subdirectories.
- Separate reusable UI components, pages, layouts, services, utilities, assets, and data.
- Avoid placing all components, styles, and content in a single directory.
- Use meaningful and consistent file and directory names.
- Keep related files together.
- Avoid unnecessary duplication of files and code.
- Maintain a scalable structure that supports future website expansion.
- Before creating new directories or files, inspect the existing project structure and reuse appropriate existing locations.

## 3. Front-End Technologies and Development Framework

- Use ReactJS and TypeScript for frontend development.
- Use modern, stable, and well-supported frontend technologies.
- Develop reusable React components.
- Use TypeScript interfaces and types wherever appropriate.
- Follow modern React development practices and conventions.
- Maintain compatibility with the existing project architecture.
- Use appropriate CSS techniques or styling frameworks consistent with the project.
- Avoid introducing unnecessary libraries and dependencies.
- Ensure that interactive elements such as menus, forms, sliders, search options, and buttons function correctly.
- Separate the website into appropriate components, pages, and reusable UI elements.
- Use Vite as the development server and build tool.
- Run `npm run build` to create the `dist` folder for deployment.

## 4. Responsive Website Design

- Develop a fully responsive website.
- Ensure compatibility with desktops, laptops, tablets, and smartphones.
- Use responsive layouts, flexible components, and appropriate breakpoints.
- Maintain consistent typography, spacing, colors, and visual hierarchy.
- Provide intuitive navigation and a user-friendly interface.
- Follow accessibility best practices.
- Maintain a professional academic appearance appropriate for IIT Hyderabad.

## 5. News and Events Management

- Updating news items and event information must be simple, straightforward, and convenient.
- Maintain news and events information separately from the UI components.
- Use a centralized and structured approach for storing news and event data.
- Prefer structured data files or another suitable content-management approach.
- Avoid hardcoding news and event information directly into multiple React components.
- Make it possible to add, edit, and remove news items and events without modifying the main page layouts or unrelated components.
- Use consistent data structures for news and events.
- Include appropriate information such as title, date, description, image, category, and relevant links, wherever applicable.
- Ensure that newly added items are displayed automatically in the appropriate website sections.
- Retain all important institutional information, documents, notifications, announcements, and academic resources.

## 6. Coding Standards and Best Practices

- Follow industry-standard software development and coding practices.
- Write clean, readable, reusable, and maintainable code.
- Follow consistent naming conventions.
- Use modular programming and component-based architecture.
- Avoid unnecessary code duplication.
- Use appropriate error handling and validation.
- Follow TypeScript type-safety practices.
- Maintain consistent formatting and indentation.
- Use meaningful comments and documentation wherever necessary.
- Avoid unnecessary complexity and tightly coupled components.
- Ensure that code changes do not introduce errors or break existing functionality.
- Code checks: use ESLint to find mistakes and Prettier for formatting.

## 7. Website Navigation and Information Architecture

- Develop a clear and logical navigation structure.
- Maintain consistent header, footer, and navigation menus across all pages.
- Implement dropdown menus wherever required.
- Provide breadcrumbs for navigating between different levels of the website.
- Include a search facility to locate departmental information.
- Ensure that all important information is accessible within a reasonable number of navigation steps.
- Provide appropriate links between related pages.

## 8. Website Migration and Existing Content Preservation

- Conduct a complete inventory of existing webpages and content before redevelopment.
- Identify all existing URLs and important external references.
- Migrate relevant content, images, documents, publications, and departmental resources.
- Preserve important existing URLs wherever possible.
- Implement appropriate 301 redirects when URLs change.
- Ensure that no important information is unintentionally lost during migration.
- Maintain a backup of the existing WordPress website until the new website is successfully deployed and verified.

## 9. Search Engine Optimisation (SEO)

- Implement appropriate page titles, meta descriptions, and heading structures.
- Use meaningful URLs and appropriate image descriptions.
- Ensure that important institutional pages are easily discoverable through search engines.

## 10. Content and Data Integrity

- Preserve the accuracy of departmental information.
- Do not invent faculty details, research publications, academic programmes, events, or institutional information.
- Reuse existing verified content wherever possible.
- Do not remove important existing information without authorization.
- Use appropriate image formats and optimize images for website performance.
- Maintain consistency in content presentation across pages.

## 11. Security and Data Protection

- Implement appropriate security measures to protect the website against common vulnerabilities.
- Use HTTPS for secure communication.
- Validate and sanitise all user inputs.
- Secure administrative interfaces and access credentials.
- Follow institutional IT security policies and applicable data protection requirements.

## 12. Testing and Quality Assurance

- Test all significant modifications locally before considering them complete.
- Check all navigation links and interactive elements.
- Verify responsive behaviour across different screen sizes.
- Check for TypeScript errors and browser console errors.
- Ensure that news and events can be updated using the intended content-management approach.
- Verify that existing website functionality continues to work after modifications.
- Identify and rectify broken links, display issues, and functional errors.
- Conduct security and accessibility checks before deployment.

## 13. Git and Repository Management

- Preserve the existing Git repository structure and configuration.
- Avoid deleting or overwriting existing files unnecessarily.
- Review changes before committing them.
- Do not push changes directly to the main branch without authorization.
- Use appropriate development branches when required.
- Keep the repository organized and free from unnecessary files.
- Never expose API keys, passwords, or sensitive credentials in the repository.
- Maintain a `.gitignore` file.
- Do not commit generated build files, temporary files, or unnecessary dependencies.
- Review the Git diff before committing changes.

## 14. Deployment and Maintenance

- Maintain proper version control using Git and a suitable repository management platform, i.e., GitHub.
- Prepare appropriate documentation covering the project structure, installation procedures, and deployment process.
- Maintain a backup of the existing website before migration.
- Deploy the redesigned website in a staging environment for review and approval before making it publicly available.
- Establish a mechanism for regular updates, backups, security patches, and performance monitoring.
- Ensure that the website can be maintained and modified by the institutional technical team without depending entirely on external developers.

## 15. Error Handling and Website Reliability

- Implement appropriate 404 (Page Not Found) pages.
- Provide meaningful error messages for failed operations.
- Handle missing images and unavailable resources gracefully.
- Ensure that broken links are identified and corrected.
- Provide appropriate loading indicators for operations that require time.
- Ensure that the website remains usable when optional external services are unavailable.

## 16. Documentation

- Maintain a README file containing project information.
- Document installation and setup procedures.
- Document the purpose of important directories and components.
- Maintain instructions for adding and modifying website content.
- Document environment variables and configuration requirements.
- Document build and deployment procedures.

## 17. Instructions for Claude

When working on this project:

- Read and follow the instructions in this file before making changes.
- Inspect the existing project structure and understand the current implementation.
- Follow the specified ReactJS and TypeScript development requirements.
- Maintain a clean and hierarchical directory structure.
- Ensure that news and events can be updated easily.
- Follow industry-standard coding practices.
- Implement changes incrementally and avoid unnecessary modifications.
- Test significant changes before considering the task complete.
- Explain important changes and identify the files modified.
- Ask for clarification whenever requirements are ambiguous.

## 18. Colour Scheme and Rendering

- Use a neutral, aesthetically pleasing palette in line with those common on university and faculty websites.
- Use white or off-white backgrounds, dark grey body text, one deep primary colour (such as navy blue), and one accent colour used sparingly.
- Choose primary and accent colours that suit the existing logo.
- Define all colours once as CSS variables and reuse them across the site.
- Meet WCAG AA contrast: at least 4.5:1 for normal text and 3:1 for large text.
- Do not use colour alone to convey meaning; for example, underline links in body text.
- Give links, buttons, and menus clear hover and keyboard focus states.
- Avoid bright gradients, and place text over images only where it stays readable.
- Do not apply colour filters to the logo or to photographs of people.
- Check how colours look on desktop and mobile screens, in different browsers.