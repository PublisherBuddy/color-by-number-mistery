# Product Requirements Document (PRD)
# Color-by-Number Image Generator Web Application

**Document Version:** 2.0  
**Last Updated:** January 2025  
**Status:** Draft  

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Product Vision & Goals](#2-product-vision--goals)
3. [User Personas](#3-user-personas)
4. [Functional Requirements](#4-functional-requirements)
5. [Non-Functional Requirements](#5-non-functional-requirements)
6. [Technical Specifications](#6-technical-specifications)
7. [User Interface Requirements](#7-user-interface-requirements)
8. [Data Models](#8-data-models)
9. [API Specifications](#9-api-specifications)
10. [Security Requirements](#10-security-requirements)
11. [Feature Phasing & Roadmap](#11-feature-phasing--roadmap)
12. [Acceptance Criteria](#12-acceptance-criteria)
13. [Constraints & Assumptions](#13-constraints--assumptions)
14. [Glossary](#14-glossary)

---

## 1. Executive Summary

### 1.1 Product Overview

The Color-by-Number Image Generator is a web application that transforms user-uploaded images into color-by-number artwork. Users upload an image in common formats (JPEG, PNG, SVG), configure parameters such as grid size, cell shape, color palette size, and output dimensions, and receive a printable or interactive color-by-number output where each grid cell is assigned a number corresponding to a color from a reduced palette.

### 1.2 Problem Statement

Creating color-by-number artwork from photographs or digital images traditionally requires:
- Specialized software (often expensive)
- Manual effort and artistic skill
- Technical knowledge of image processing

This application democratizes the creation of color-by-number art, making it accessible to educators, parents, hobbyists, and artists without requiring technical expertise.

### 1.3 Target Users

- Parents creating activities for children
- Educators developing classroom materials
- Art therapy practitioners
- Hobbyists and craft enthusiasts
- Small business owners creating custom coloring products (e.g., KDP publishers)

### 1.4 Success Metrics

| Metric | Target (MVP) | Target (6 months) |
|--------|--------------|-------------------|
| Image processing success rate | >95% | >99% |
| Average processing time | <5 seconds | <3 seconds |
| User satisfaction (if measured) | N/A | >4.0/5.0 |
| Export completion rate | >80% | >90% |

---

## 2. Product Vision & Goals

### 2.1 Vision Statement

To provide the simplest, most intuitive tool for transforming any image into beautiful color-by-number artwork—entirely in the browser, with no external dependencies, subscriptions, or technical barriers.

### 2.2 Product Goals

**Primary Goals (MVP):**
1. Enable single-image upload and processing
2. Provide intuitive controls for customizing output
3. Generate accurate, aesthetically pleasing color-by-number grids
4. Support multiple cell shapes (square, circle, triangle, hexagon, diamond)
5. Allow export in multiple formats with print-ready sizing
6. Operate entirely client-side with no server dependencies

**Secondary Goals (Future Versions):**
1. Support batch processing for efficiency
2. Enable user accounts for saving and managing creations
3. Provide cloud storage for images and projects
4. Build a community gallery for sharing creations

### 2.3 Out of Scope (All Versions)

- Mobile native applications (web-responsive only)
- Integration with external APIs for image processing
- AI-powered automatic enhancement
- E-commerce/payment processing
- Social media direct sharing integration
- Real-time collaborative editing

---

## 3. User Personas

### 3.1 Persona 1: Sarah the Parent

**Demographics:** 35 years old, mother of two children (ages 5 and 8)

**Goals:**
- Create personalized coloring activities using family photos
- Keep children engaged during quiet time
- Produce activities quickly without learning complex software

**Pain Points:**
- Limited time to learn new tools
- Frustrated by subscription-based software
- Needs results that are appropriate for young children (simpler grids)

**Technical Proficiency:** Basic (comfortable with web browsing, email)

**Usage Pattern:** Occasional (1-2 times per week)

### 3.2 Persona 2: Michael the Educator

**Demographics:** 42 years old, elementary school art teacher

**Goals:**
- Create curriculum-aligned art activities
- Process multiple images for class distribution
- Customize difficulty levels for different age groups

**Pain Points:**
- School budget constraints limit software purchases
- Needs to create materials for 25+ students
- Requires consistent, predictable output quality

**Technical Proficiency:** Intermediate

**Usage Pattern:** Regular during school year (3-5 times per week in bursts)

### 3.3 Persona 3: Emma the KDP Publisher

**Demographics:** 28 years old, craft enthusiast and Amazon KDP seller

**Goals:**
- Transform artwork and photographs into sellable coloring books
- Maintain consistent quality across products
- Build a library of created designs
- Process multiple images efficiently for book creation

**Pain Points:**
- Current tools produce inconsistent results
- Loses track of previous creations
- Needs high-resolution export for printing at specific book sizes
- Requires batch processing for efficiency

**Technical Proficiency:** Intermediate to Advanced

**Usage Pattern:** Frequent (daily during product creation phases)

---

## 4. Functional Requirements

### 4.1 MVP Features (Version 1.0)

#### FR-1: Image Upload

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-1.1 | System shall accept image uploads via file picker dialog | Must Have | Standard file input |
| FR-1.2 | System shall accept image uploads via drag-and-drop | Must Have | Drop zone UI element |
| FR-1.3 | System shall support JPEG format (.jpg, .jpeg) | Must Have | Most common format |
| FR-1.4 | System shall support PNG format (.png) | Must Have | Supports transparency |
| FR-1.5 | System shall support SVG format (.svg) | Should Have | Vector graphics |
| FR-1.6 | System shall support WebP format (.webp) | Could Have | Modern format |
| FR-1.7 | System shall validate file type before processing | Must Have | Security/UX |
| FR-1.8 | System shall enforce maximum file size of 20MB | Must Have | Performance |
| FR-1.9 | System shall display upload progress indicator | Should Have | UX improvement |
| FR-1.10 | System shall display error messages for invalid uploads | Must Have | Clear feedback |
| FR-1.11 | System shall support selecting multiple images at once | Must Have | Batch preparation |

#### FR-2: Image Preview & Management

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-2.1 | System shall display uploaded image preview | Must Have | Immediate feedback |
| FR-2.2 | System shall maintain aspect ratio in preview | Must Have | Accurate representation |
| FR-2.3 | System shall display image metadata (dimensions, file size) | Should Have | Informational |
| FR-2.4 | System shall allow user to remove/replace uploaded image | Must Have | Error recovery |
| FR-2.5 | System shall display thumbnail of source image alongside output | Must Have | Reference comparison |
| FR-2.6 | System shall show output grid dimensions (e.g., "62×82") | Must Have | Size awareness |

#### FR-3: Book/Output Size Configuration

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-3.1 | System shall provide book size presets in inches | Must Have | Print-ready output |
| FR-3.2 | System shall support 8.5×11 inch format | Must Have | US Letter |
| FR-3.3 | System shall support 8×10 inch format | Must Have | Common photo size |
| FR-3.4 | System shall support 8.5×8.5 inch format | Must Have | Square format |
| FR-3.5 | System shall provide "More" option for additional sizes | Should Have | A4, custom sizes |
| FR-3.6 | System shall allow custom dimension input | Could Have | Advanced users |

#### FR-4: Grid Configuration

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-4.1 | System shall provide grid size presets | Must Have | Quick selection |
| FR-4.2 | System shall offer "Detailed" preset (e.g., 62×82) | Must Have | High detail |
| FR-4.3 | System shall offer "Medium" preset (e.g., 50×66) | Must Have | Balanced |
| FR-4.4 | System shall offer "Simple" preset (e.g., 38×50) | Must Have | Easy/kids |
| FR-4.5 | Grid presets shall show both column×row dimensions | Must Have | Clarity |
| FR-4.6 | Grid dimensions shall auto-adjust based on book size and aspect ratio | Must Have | Proportional output |
| FR-4.7 | System shall display live preview of grid overlay | Must Have | Visual feedback |

#### FR-5: Cell Shape Configuration

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-5.1 | System shall support Square cell shape | Must Have | Default/primary |
| FR-5.2 | System shall support Circle cell shape | Must Have | Alternative aesthetic |
| FR-5.3 | System shall support Triangle cell shape | Should Have | Geometric variety |
| FR-5.4 | System shall support Hexagon cell shape | Should Have | Popular alternative |
| FR-5.5 | System shall support Diamond cell shape | Should Have | Additional option |
| FR-5.6 | System shall provide dropdown selector for shape | Must Have | UI element |

#### FR-6: Color Palette Configuration

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-6.1 | System shall provide color count dropdown selector | Must Have | Primary parameter |
| FR-6.2 | System shall support 12 color palette | Must Have | Simple option |
| FR-6.3 | System shall support 24 color palette | Must Have | Standard option |
| FR-6.4 | System shall support 36 color palette | Must Have | Detailed option |
| FR-6.5 | System shall support 48 color palette | Should Have | Maximum detail |
| FR-6.6 | System shall auto-generate optimal color palette from image | Must Have | Core algorithm |
| FR-6.7 | System shall display palette with color swatches | Must Have | Visual feedback |
| FR-6.8 | System shall display color names (e.g., "Crimson Red", "Apple Green") | Must Have | Human-readable |
| FR-6.9 | System shall display hex codes for each color (e.g., #842838) | Must Have | Technical reference |
| FR-6.10 | System shall assign numbers (1-N) to each palette color | Must Have | Core feature |
| FR-6.11 | System shall provide "Hide white color" checkbox option | Should Have | Print optimization |
| FR-6.12 | System shall provide "Use letters for colors 10+" checkbox | Should Have | Readability for large palettes |
| FR-6.13 | System shall sort/organize palette logically | Should Have | By hue or luminosity |

#### FR-7: Stroke/Grid Line Configuration

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-7.1 | System shall provide stroke width control | Must Have | Line thickness |
| FR-7.2 | Stroke width shall range from 0.01 to 0.3 | Must Have | Fine control |
| FR-7.3 | Stroke width shall default to 0.07 | Should Have | Balanced default |
| FR-7.4 | System shall provide stroke color picker | Must Have | Customization |
| FR-7.5 | Stroke color shall default to #707070 (gray) | Should Have | Neutral default |
| FR-7.6 | System shall display stroke color as hex input with color swatch | Should Have | Visual + precise |

#### FR-8: Number/Text Configuration

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-8.1 | System shall provide font family selector | Should Have | Typography choice |
| FR-8.2 | System shall support Arial font | Must Have | Universal default |
| FR-8.3 | System shall support additional common fonts | Could Have | Variety |
| FR-8.4 | System shall provide font color picker | Must Have | Customization |
| FR-8.5 | Font color shall default to #707070 (gray) | Should Have | Readable default |
| FR-8.6 | Number font size shall auto-scale based on cell size | Must Have | Readability |
| FR-8.7 | Numbers shall be centered within each cell | Must Have | Alignment |

#### FR-9: Image Processing

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-9.1 | System shall process image entirely client-side | Must Have | No server dependency |
| FR-9.2 | System shall reduce image colors to specified palette | Must Have | Core algorithm |
| FR-9.3 | System shall use median-cut or k-means for color quantization | Must Have | Algorithm choice |
| FR-9.4 | System shall assign dominant color to each grid cell | Must Have | Core algorithm |
| FR-9.5 | System shall handle edge cases (cells spanning multiple colors) | Must Have | Quality assurance |
| FR-9.6 | System shall display processing progress indicator | Should Have | UX for large images |
| FR-9.7 | System shall complete processing within 10 seconds for typical images | Must Have | Performance target |
| FR-9.8 | System shall use Web Workers for processing (non-blocking UI) | Should Have | UX improvement |
| FR-9.9 | Processing shall be triggered by "Create" button | Must Have | Explicit action |

#### FR-10: Output Views & Display

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-10.1 | System shall provide "Color" view (cells filled with colors) | Must Have | Solution/preview |
| FR-10.2 | System shall provide "Number" view (outlined cells with numbers) | Must Have | For printing/coloring |
| FR-10.3 | System shall provide "Palette" view (color legend display) | Must Have | Reference key |
| FR-10.4 | System shall provide tab-based switching between views | Must Have | UI navigation |
| FR-10.5 | System shall display color number badges in horizontal row | Must Have | Quick palette reference |
| FR-10.6 | Color badges shall be clickable/highlightable | Should Have | Interactive reference |
| FR-10.7 | System shall provide zoom control slider | Must Have | Detail inspection |
| FR-10.8 | Zoom shall display percentage (e.g., "100%") | Should Have | Precise control |
| FR-10.9 | System shall allow panning when zoomed in | Should Have | Navigation |

#### FR-11: Palette/Legend Display

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-11.1 | System shall display full color legend in two-column layout | Must Have | Compact display |
| FR-11.2 | Each legend item shall show: number, color swatch, color name | Must Have | Complete info |
| FR-11.3 | Legend shall be printable separately | Should Have | Flexibility |
| FR-11.4 | Legend shall match the numbering in the grid | Must Have | Consistency |

#### FR-12: Export Functionality

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-12.1 | System shall export to PNG format | Must Have | Universal support, raster |
| FR-12.2 | System shall export to PNG with transparency | Must Have | Transparent background option |
| FR-12.3 | System shall export to JPEG/JPG format | Must Have | Smaller file size, web use |
| FR-12.4 | System shall provide JPEG quality slider (1-100%) | Should Have | File size vs quality control |
| FR-12.5 | System shall export to PDF format | Must Have | Print-ready |
| FR-12.6 | System shall export to SVG format | Must Have | Vector, infinitely scalable |
| FR-12.7 | System shall export to EPS format | Should Have | Vector, professional print |
| FR-12.8 | Export shall respect selected book size dimensions | Must Have | Print accuracy |
| FR-12.9 | Export shall include both grid and legend | Must Have | Complete output |
| FR-12.10 | System shall provide download button with icon | Must Have | Clear action |
| FR-12.11 | System shall generate unique filename with timestamp | Should Have | Organization |
| FR-12.12 | PDF export shall be formatted for selected paper size | Must Have | Print convenience |
| FR-12.13 | System shall support high-resolution export (300 DPI) | Must Have | Print quality |
| FR-12.14 | System shall provide export format selector dropdown | Must Have | Format selection UI |
| FR-12.15 | System shall show file size estimate before export | Could Have | User awareness |
| FR-12.16 | Vector exports (SVG/EPS) shall preserve editability | Must Have | Post-export editing |

#### FR-13: Project Management (Single Session)

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-13.1 | System shall provide edit action (pencil icon) | Should Have | Modify settings |
| FR-13.2 | System shall provide delete action (trash icon) | Must Have | Remove from queue |
| FR-13.3 | System shall allow reordering of images in queue | Should Have | Workflow control |
| FR-13.4 | System shall show "Click to move back to top" for queued images | Should Have | Navigation hint |

### 4.2 Version 2.0 Features

#### FR-14: Batch Processing

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-14.1 | System shall accept multiple image uploads simultaneously | Must Have (v2) | Core batch feature |
| FR-14.2 | System shall display queue of images pending processing | Must Have (v2) | Queue management |
| FR-14.3 | System shall apply same settings to all images in batch | Must Have (v2) | Consistency |
| FR-14.4 | System shall allow per-image setting overrides | Should Have (v2) | Flexibility |
| FR-14.5 | System shall process images sequentially (not parallel) | Must Have (v2) | Resource management |
| FR-14.6 | System shall display individual and overall progress | Must Have (v2) | Feedback |
| FR-14.7 | System shall export batch as ZIP archive | Must Have (v2) | Convenience |
| FR-14.8 | System shall limit batch size to 50 images | Must Have (v2) | Performance |
| FR-14.9 | System shall allow cancellation of batch processing | Should Have (v2) | Control |
| FR-14.10 | System shall continue processing remaining images if one fails | Should Have (v2) | Resilience |
| FR-14.11 | System shall display image count indicator (e.g., "Images: 18") | Should Have (v2) | Awareness |

#### FR-15: User Authentication

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-15.1 | System shall provide user registration (email/password) | Must Have (v2) | Account creation |
| FR-15.2 | System shall provide user login | Must Have (v2) | Authentication |
| FR-15.3 | System shall provide password reset via email | Must Have (v2) | Account recovery |
| FR-15.4 | System shall provide "Change password" functionality | Must Have (v2) | Account management |
| FR-15.5 | System shall provide OAuth login (Google) | Should Have (v2) | Convenience |
| FR-15.6 | System shall provide OAuth login (Apple) | Could Have (v2) | iOS users |
| FR-15.7 | System shall maintain user session | Must Have (v2) | UX |
| FR-15.8 | System shall provide logout functionality | Must Have (v2) | Security |
| FR-15.9 | System shall validate email format | Must Have (v2) | Data quality |
| FR-15.10 | System shall enforce password requirements (min 8 chars, complexity) | Must Have (v2) | Security |
| FR-15.11 | System shall allow guest usage (no account required for basic features) | Must Have (v2) | Low barrier |

#### FR-16: Cloud Storage & Project Management

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-16.1 | System shall save projects to user account | Must Have (v2) | Persistence |
| FR-16.2 | Project shall include: original image, settings, generated output | Must Have (v2) | Complete state |
| FR-16.3 | System shall display user's project library | Must Have (v2) | Access |
| FR-16.4 | System shall provide project search/filter | Should Have (v2) | Navigation |
| FR-16.5 | System shall allow project deletion | Must Have (v2) | Management |
| FR-16.6 | System shall allow project duplication | Should Have (v2) | Convenience |
| FR-16.7 | System shall allow project renaming | Must Have (v2) | Organization |
| FR-16.8 | System shall display project thumbnails | Should Have (v2) | Visual navigation |
| FR-16.9 | System shall enforce storage quota per user (e.g., 100 projects) | Must Have (v2) | Resource limits |
| FR-16.10 | System shall display storage usage | Should Have (v2) | Awareness |

### 4.3 Version 3.0 Features (Future Consideration)

| ID | Feature | Description |
|----|---------|-------------|
| FR-17 | Public Gallery | Users can optionally publish creations to community gallery |
| FR-18 | Template Library | Pre-made templates and outlines users can color |
| FR-19 | Advanced Shapes | Support for custom grid shapes (puzzle pieces, organic) |
| FR-20 | Difficulty Rating | Auto-calculate and display difficulty based on grid/color count |
| FR-21 | Print Service Integration | Partner with print-on-demand services |
| FR-22 | Sharing Links | Generate shareable links to interactive coloring pages |
| FR-23 | Course/Tutorial Section | Educational content for users (as seen in competitor) |

---

## 5. Non-Functional Requirements

### 5.1 Performance

| ID | Requirement | Target | Measurement |
|----|-------------|--------|-------------|
| NFR-1.1 | Page initial load time | <3 seconds | Lighthouse |
| NFR-1.2 | Time to interactive | <4 seconds | Lighthouse |
| NFR-1.3 | Image processing time (1MP image) | <3 seconds | Automated test |
| NFR-1.4 | Image processing time (5MP image) | <8 seconds | Automated test |
| NFR-1.5 | Export generation time | <2 seconds | Automated test |
| NFR-1.6 | UI responsiveness during processing | No blocking | Manual test |
| NFR-1.7 | Memory usage (peak) | <500MB | Browser dev tools |

### 5.2 Scalability (Version 2.0+)

| ID | Requirement | Target | Notes |
|----|-------------|--------|-------|
| NFR-2.1 | Concurrent users | 1,000 | Initial launch |
| NFR-2.2 | Database read latency | <100ms | 95th percentile |
| NFR-2.3 | Database write latency | <200ms | 95th percentile |
| NFR-2.4 | Image storage capacity | 1TB initial | Expandable |
| NFR-2.5 | Horizontal scaling | Supported | Cloud architecture |

### 5.3 Reliability

| ID | Requirement | Target | Notes |
|----|-------------|--------|-------|
| NFR-3.1 | Application availability | 99.5% | Monthly |
| NFR-3.2 | Data durability | 99.99% | Cloud storage |
| NFR-3.3 | Graceful degradation | Required | Offline-capable MVP |
| NFR-3.4 | Error recovery | Auto-retry (3x) | Network operations |

### 5.4 Compatibility

| ID | Requirement | Target | Notes |
|----|-------------|--------|-------|
| NFR-4.1 | Chrome (latest 2 versions) | Full support | Primary browser |
| NFR-4.2 | Firefox (latest 2 versions) | Full support | Secondary browser |
| NFR-4.3 | Safari (latest 2 versions) | Full support | macOS/iOS users |
| NFR-4.4 | Edge (latest 2 versions) | Full support | Windows users |
| NFR-4.5 | Mobile browsers (responsive) | Full support | Touch interfaces |
| NFR-4.6 | Minimum screen width | 320px | Mobile phones |
| NFR-4.7 | Tablet support | Optimized | Touch + larger screen |

### 5.5 Accessibility

| ID | Requirement | Target | Notes |
|----|-------------|--------|-------|
| NFR-5.1 | WCAG compliance level | 2.1 AA | Accessibility standard |
| NFR-5.2 | Keyboard navigation | Full support | All interactive elements |
| NFR-5.3 | Screen reader compatibility | Full support | ARIA labels |
| NFR-5.4 | Color contrast ratio | Minimum 4.5:1 | Text elements |
| NFR-5.5 | Focus indicators | Visible | Interactive elements |
| NFR-5.6 | Alt text for images | Required | All images |

### 5.6 Internationalization (Version 2.0+)

| ID | Requirement | Target | Notes |
|----|-------------|--------|-------|
| NFR-6.1 | Default language | English | MVP |
| NFR-6.2 | RTL support | Prepared | Architecture ready |
| NFR-6.3 | Date/number formatting | Locale-aware | User preference |
| NFR-6.4 | Future languages | Spanish, French, German | Priority order |

---

## 6. Technical Specifications

### 6.1 Technology Stack

#### MVP (Version 1.0) - Client-Side Only

| Layer | Technology | Rationale |
|-------|------------|-----------|
| Markup | HTML5 | Standard, semantic |
| Styling | CSS3 (with CSS Variables) | Modern, maintainable |
| Logic | Vanilla JavaScript (ES6+) | No framework overhead |
| Image Processing | Canvas API | Native browser support |
| File Handling | File API, Blob API | Standard browser APIs |
| PDF Generation | jsPDF (library) | Lightweight, no server needed |
| SVG Generation | Native DOM/String building | No library needed |
| EPS Generation | Custom converter or jsPDF-eps plugin | Vector print format |
| Build Tool | None (or Vite for dev convenience) | Simplicity |

#### Version 2.0 - Full Stack

| Layer | Technology | Rationale |
|-------|------------|-----------|
| Frontend Framework | React or Vue 3 | Component architecture |
| State Management | Zustand or Pinia | Lightweight |
| Backend Framework | Node.js + Express or Python + FastAPI | Developer preference |
| Database | PostgreSQL | Relational, robust |
| Object Storage | AWS S3 or equivalent | Scalable image storage |
| Authentication | Auth0 or Firebase Auth | Secure, managed |
| Hosting | Vercel/Netlify (frontend), Railway/Render (backend) | Modern PaaS |

### 6.2 Core Algorithms

#### 6.2.1 Color Quantization Algorithm

**Primary: Median Cut Algorithm**

```
ALGORITHM MedianCut(pixels, numColors):
    1. Create initial bucket containing all pixels
    2. WHILE number of buckets < numColors:
        a. Select bucket with largest color range
        b. Find channel (R, G, or B) with largest range in bucket
        c. Sort pixels in bucket by that channel
        d. Split bucket at median into two new buckets
    3. FOR each bucket:
        a. Calculate average color of all pixels
        b. Add to palette
    4. RETURN palette
```

**Alternative: K-Means Clustering** (if better results needed)

```
ALGORITHM KMeans(pixels, numColors, maxIterations=20):
    1. Initialize K centroids randomly from pixel colors
    2. REPEAT until convergence OR maxIterations:
        a. Assign each pixel to nearest centroid
        b. Recalculate centroid as mean of assigned pixels
        c. Check for convergence (centroids unchanged)
    3. RETURN centroids as palette
```

#### 6.2.2 Cell Color Assignment Algorithm

```
ALGORITHM AssignCellColors(image, grid, palette):
    FOR each cell in grid:
        1. Extract all pixels within cell bounds
        2. Count occurrences of each palette color (after mapping)
        3. Assign most frequent palette color to cell
        4. Store color index (number) for cell
    RETURN numbered grid
```

#### 6.2.3 Color Distance Calculation

**RGB Euclidean Distance** (Simple):
```
distance = sqrt((r1-r2)² + (g1-g2)² + (b1-b2)²)
```

**Weighted RGB** (Better perceptual accuracy):
```
rmean = (r1 + r2) / 2
distance = sqrt((2 + rmean/256)(r1-r2)² + 4(g1-g2)² + (2 + (255-rmean)/256)(b1-b2)²)
```

#### 6.2.4 Color Naming Algorithm

```
ALGORITHM AssignColorName(rgb):
    1. Load predefined color name database (e.g., 140 CSS colors + extended)
    2. Calculate distance from input RGB to each named color
    3. Find closest match
    4. RETURN color name (e.g., "Crimson Red", "Apple Green")
```

#### 6.2.5 Cell Shape Rendering

```
ALGORITHM RenderCell(shape, x, y, size, context):
    SWITCH shape:
        CASE 'square':
            context.fillRect(x, y, size, size)
        CASE 'circle':
            context.arc(x + size/2, y + size/2, size/2, 0, 2π)
        CASE 'hexagon':
            Draw 6-sided polygon with calculated vertices
        CASE 'triangle':
            Draw 3-sided polygon (equilateral)
        CASE 'diamond':
            Draw rotated square (45°)
    context.fill()
    context.stroke()
```

#### 6.2.6 Export Algorithms

**Raster Export (PNG/JPEG):**
```
ALGORITHM ExportRaster(grid, format, options):
    1. Create off-screen canvas at target DPI (300 for print)
    2. Calculate pixel dimensions from book size (e.g., 8.5×11 @ 300DPI = 2550×3300px)
    3. Render grid to canvas using RenderCell algorithm
    4. IF format == 'PNG' AND options.transparent:
        a. Do not fill background (preserve alpha channel)
    5. ELSE:
        a. Fill background with white
    6. IF format == 'JPEG':
        a. Convert to JPEG with quality setting (0.0-1.0)
    7. Export as data URL or Blob
    8. Trigger download
```

**Vector Export (SVG):**
```
ALGORITHM ExportSVG(grid, palette, config):
    1. Create SVG root element with viewBox matching book dimensions
    2. Add <defs> section for reusable elements (optional)
    3. FOR each cell in grid:
        a. Create appropriate shape element (<rect>, <circle>, <polygon>)
        b. Set fill="none" or fill color based on view mode
        c. Set stroke color and width
        d. Add <text> element with number, centered in cell
    4. Add legend group with palette swatches and labels
    5. Serialize SVG to string
    6. Create Blob with MIME type "image/svg+xml"
    7. Trigger download
```

**Vector Export (EPS):**
```
ALGORITHM ExportEPS(grid, palette, config):
    1. Generate SVG using ExportSVG algorithm
    2. Convert SVG to EPS using one of:
        a. Client-side conversion library (limited support)
        b. PostScript string generation directly
        c. Server-side conversion (v2 only)
    3. EPS header with BoundingBox matching book dimensions
    4. Convert shapes to PostScript path commands:
        - moveto, lineto, curveto for paths
        - setrgbcolor for fills and strokes
        - show for text with font embedding
    5. Trigger download with .eps extension
    
    NOTE: True EPS export may require server-side processing
    for full compatibility. MVP may offer SVG as primary vector format.
```

**PNG Transparency Handling:**
```
ALGORITHM ExportPNGTransparent(grid, config):
    1. Create canvas with transparent background (no fillRect)
    2. FOR each cell:
        a. Draw stroke (border) only
        b. Draw number text
        c. Do NOT fill cell interior
    3. Export as PNG-32 with alpha channel preserved
    4. Resulting file has transparent cells, visible grid lines and numbers
```

### 6.3 File Structure (MVP)

```
color-by-number/
├── index.html
├── css/
│   ├── main.css
│   ├── components/
│   │   ├── upload.css
│   │   ├── controls.css
│   │   ├── preview.css
│   │   ├── palette.css
│   │   └── export.css
│   └── utilities.css
├── js/
│   ├── main.js
│   ├── modules/
│   │   ├── imageLoader.js
│   │   ├── colorQuantizer.js
│   │   ├── colorNamer.js
│   │   ├── gridGenerator.js
│   │   ├── shapeRenderer.js
│   │   ├── renderer.js
│   │   └── exporter.js
│   ├── workers/
│   │   └── processWorker.js
│   └── utils/
│       ├── colorUtils.js
│       ├── colorNames.js
│       └── canvasUtils.js
├── assets/
│   ├── icons/
│   └── fonts/
├── lib/
│   └── jspdf.min.js
└── README.md
```

### 6.4 State Management (MVP)

```javascript
// Application state structure
const AppState = {
    // Source images (supports multiple)
    images: [
        {
            id: 'uuid',
            file: null,           // File object
            dataUrl: null,        // Base64 data URL
            width: 0,
            height: 0,
            aspectRatio: 1,
            status: 'pending',    // 'pending' | 'processing' | 'complete' | 'error'
            result: null          // Processed result
        }
    ],
    
    // Active image index
    activeImageIndex: 0,
    
    // Configuration
    config: {
        // Book size
        bookSize: {
            width: 8.5,
            height: 11,
            unit: 'inches',
            preset: '8.5x11'      // '8.5x11' | '8x10' | '8.5x8.5' | 'custom'
        },
        
        // Grid settings
        grid: {
            preset: 'medium',     // 'detailed' | 'medium' | 'simple'
            columns: 50,
            rows: 66,             // Auto-calculated based on aspect ratio
        },
        
        // Shape
        cellShape: 'square',      // 'square' | 'circle' | 'triangle' | 'hexagon' | 'diamond'
        
        // Colors
        colorCount: 24,           // 12 | 24 | 36 | 48
        hideWhiteColor: false,
        useLettersFor10Plus: false,
        
        // Stroke
        stroke: {
            width: 0.07,
            color: '#707070'
        },
        
        // Font
        font: {
            family: 'Arial',
            color: '#707070'
        }
    },
    
    // Processing results (for active image)
    result: {
        palette: [],              // Array of {index, r, g, b, hex, name}
        grid: [],                 // 2D array of color indices
        isProcessed: false
    },
    
    // UI state
    ui: {
        activeView: 'color',      // 'color' | 'number' | 'palette'
        zoom: 100,
        isProcessing: false,
        processingProgress: 0,
        error: null
    }
};
```

### 6.5 Color Name Database

The application should include a comprehensive color name database for human-readable palette names:

```javascript
const COLOR_NAMES = {
    // Reds
    '#842838': 'Crimson Red',
    '#EF4444': 'Poppy Red',
    '#DC143C': 'Carmine Red',
    '#B22222': 'Tuscan Red',
    '#FF6B6B': 'Process Red',
    
    // Oranges
    '#FF6E12': 'Orange',
    '#FF8C00': 'Spanish Orange',
    '#FFA500': 'Yellowed Orange',
    
    // Yellows
    '#FFFF6A': 'Canary Yellow',
    '#DAA520': 'Goldenrod',
    
    // Greens
    '#4DAD44': 'Apple Green',
    '#158245': 'Grass Green',
    
    // Blues
    '#007EB4': 'True Blue',
    '#4169E1': 'Cerulean Blue',
    '#1E3A5F': 'Indigo Blue',
    '#00CED1': 'Light Aqua',
    
    // Purples
    '#8B008B': 'Violet',
    '#9370DB': 'Parma Violet',
    '#702963': 'Mulberry',
    
    // Browns
    '#A0522D': 'Sienna Brown',
    '#D2691E': 'Light Umber',
    
    // Neutrals
    '#000000': 'Black',
    '#FFFFFF': 'White',
    '#C0C0C0': 'Silver',
    '#F5DEB3': 'Cream',
    '#FFDAB9': 'Peach',
    '#FFE4C4': 'Light Peach',
    '#CFB53B': 'Metallic Gold',
    '#FFC0CB': 'Pink',
    
    // ... extend with 100+ colors for accurate naming
};
```

---

## 7. User Interface Requirements

### 7.1 Layout Structure

```
┌─────────────────────────────────────────────────────────────────────────┐
│  HEADER                                                                 │
│  [Logo] Color By Number                    [Tool] [Course]  [ChgPwd] [Logout] │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌─────────────────────┐  ┌───────────────────────────────────────────┐ │
│  │  CONTROLS PANEL     │  │                                           │ │
│  │                     │  │   ┌─────────┐  [Color] [Number] [Palette] │ │
│  │  Book Size          │  │   │ Thumb-  │        (62×82)     (26)     │ │
│  │  [8.5×11][8×10]...  │  │   │  nail   │                             │ │
│  │                     │  │   └─────────┘   Zoom: 100% [────●────]    │ │
│  │  Grid Size          │  │                                   [✎][↓][🗑]│ │
│  │  [Detailed][Med]... │  │   ┌─────────────────────────────────────┐ │ │
│  │  62×82              │  │   │                                     │ │ │
│  │                     │  │   │                                     │ │ │
│  │  Image              │  │   │         MAIN CANVAS                 │ │ │
│  │  [Choose Files]     │  │   │                                     │ │ │
│  │  Select multiple    │  │   │    (Color/Number/Palette View)      │ │ │
│  │                     │  │   │                                     │ │ │
│  │  Shape              │  │   │                                     │ │ │
│  │  [Square ▼]         │  │   │                                     │ │ │
│  │                     │  │   │                                     │ │ │
│  │  Number of Colors   │  │   └─────────────────────────────────────┘ │ │
│  │  [24 ▼]             │  │                                           │ │
│  │                     │  │   COLOR BADGES                            │ │
│  │  ┌─ Palette ──────┐ │  │   [1][2][3][4][5]...[24]                  │ │
│  │  │ 1 Crimson Red  │ │  │                                           │ │
│  │  │ 2 Orange       │ │  └───────────────────────────────────────────┘ │
│  │  │ 3 Canary Yel...│ │                                                │
│  │  └────────────────┘ │                                                │
│  │                     │                                                │
│  │  ☐ Hide white color │                                                │
│  │  ☐ Use letters 10+  │                                                │
│  │                     │                                                │
│  │  Stroke             │                                                │
│  │  Width: [0.07] [-][+]│                                               │
│  │  Color: [#707070][■] │                                               │
│  │                     │                                                │
│  │  ── Number ─────────│                                                │
│  │  Font: [Arial ▼]    │                                                │
│  │  Font Color:[#707070]│                                               │
│  │                     │                                                │
│  │  [    Create    ][↓]│                                                │
│  └─────────────────────┘                                                │
│                                                                         │
├─────────────────────────────────────────────────────────────────────────┤
│  FOOTER (optional)                                              Images: 18│
└─────────────────────────────────────────────────────────────────────────┘
```

### 7.2 Component Specifications

#### 7.2.1 Header Navigation

**Elements:**
- Logo/App name: "Color By Number"
- Navigation tabs: "Tool" (active), "Course" (future feature)
- User actions: "Change password", "Logout" (v2 with auth)

#### 7.2.2 Book Size Selector

**Elements:**
- Segmented button group with presets
- Options: 8.5×11, 8×10, 8.5×8.5, More
- "More" opens modal with additional sizes (A4, custom)

**Behavior:**
- Selecting a size updates grid calculations
- Visual indicator for selected option

#### 7.2.3 Grid Size Selector

**Elements:**
- Segmented button group with presets
- Options with dimensions shown:
  - Detailed (62×82)
  - Medium (50×66)
  - Simple (38×50)
- Dimensions update based on book size and image aspect ratio

#### 7.2.4 Image Upload Section

**Elements:**
- "Choose Files" button (styled file input)
- Helper text: "Select multiple images"
- Shows file count when files selected (e.g., "18 files")

**States:**
1. **Empty**: Button with helper text
2. **Files Selected**: Shows count, allows re-selection
3. **Error**: Red text with error message

#### 7.2.5 Shape Selector

**Elements:**
- Dropdown select with options:
  - Square (default)
  - Circle
  - Triangle
  - Hexagon
  - Diamond

#### 7.2.6 Color Count Selector

**Elements:**
- Dropdown select with options:
  - 12 Colors
  - 24 Colors (default)
  - 36 Colors
  - 48 Colors

#### 7.2.7 Palette Display (Sidebar)

**Elements:**
- Scrollable list of colors
- Each item shows:
  - Number badge (colored)
  - Color name
  - Hex code
- Example:
  ```
  [1] Crimson Red    #842838
  [2] Orange         #FF6E12
  [3] Canary Yellow  #FFFF6A
  ```

#### 7.2.8 Checkbox Options

**Elements:**
- ☐ Hide white color
- ☐ Use letters for colors 10+

**Behavior:**
- "Hide white color": Excludes white from palette/output
- "Use letters": Colors 10+ display as A, B, C... instead of 10, 11, 12...

#### 7.2.9 Stroke Settings

**Elements:**
- Width: Numeric input with +/- buttons
  - Range: 0.01 to 0.3
  - Step: 0.01
  - Default: 0.07
  - Helper text: "Enter a value from 0.01 to 0.3"
- Color: Hex input with color swatch preview
  - Default: #707070

#### 7.2.10 Font Settings (Number/Palette Tab)

**Elements:**
- Tabs: "Number" | "Palette" to switch views
- Font: Dropdown selector (Arial, etc.)
- Font Color: Hex input with swatch
  - Default: #707070

#### 7.2.11 Action Buttons

**Elements:**
- "Create" button: Primary action, green (#22C55E)
- Download button: Icon button next to Create

**Behavior:**
- Create triggers processing
- Download exports current view

#### 7.2.12 Output View Tabs

**Elements:**
- Tab bar with three options:
  - Color (shows filled grid)
  - Number (shows outlined grid with numbers)
  - Palette (shows color legend)
- Each tab shows grid dimensions: "(62×82)" or palette count "(26)"

#### 7.2.13 Canvas Toolbar

**Elements:**
- Thumbnail of source image (clickable to enlarge)
- View tabs (Color/Number/Palette)
- Zoom control: Label + slider + percentage
- Action icons: Edit (✎), Download (↓), Delete (🗑)

#### 7.2.14 Color Badge Row

**Elements:**
- Horizontal row of numbered color badges
- Each badge shows number on colored background
- Badges use actual palette colors
- Some may appear outlined (for light colors)

#### 7.2.15 Image Count Indicator

**Elements:**
- Bottom-right corner: "Images: 18"
- Shows total images in current batch

### 7.3 Responsive Breakpoints

| Breakpoint | Width | Layout Adjustments |
|------------|-------|-------------------|
| Mobile | <640px | Single column, collapsible controls panel |
| Tablet | 640-1024px | Two columns, side panel collapsible |
| Desktop | >1024px | Full layout as designed |

### 7.4 Color Scheme

**Primary Palette:**
```css
:root {
    --color-primary: #6366F1;      /* Indigo - navigation active */
    --color-primary-dark: #4F46E5;
    --color-success: #22C55E;      /* Green - Create button */
    --color-success-dark: #16A34A;
    --color-accent: #F59E0B;       /* Amber - highlights */
    --color-danger: #EF4444;       /* Red - errors/delete */
    
    --color-bg-primary: #FFFFFF;
    --color-bg-secondary: #F9FAFB;
    --color-bg-tertiary: #F3F4F6;
    
    --color-text-primary: #111827;
    --color-text-secondary: #6B7280;
    --color-text-muted: #9CA3AF;
    
    --color-border: #E5E7EB;
    --color-border-dark: #D1D5DB;
}
```

### 7.5 Typography

```css
:root {
    --font-family-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    --font-family-mono: 'JetBrains Mono', 'Fira Code', monospace;
    
    --font-size-xs: 0.75rem;    /* 12px */
    --font-size-sm: 0.875rem;   /* 14px */
    --font-size-base: 1rem;     /* 16px */
    --font-size-lg: 1.125rem;   /* 18px */
    --font-size-xl: 1.25rem;    /* 20px */
    --font-size-2xl: 1.5rem;    /* 24px */
    --font-size-3xl: 1.875rem;  /* 30px */
}
```

---

## 8. Data Models

### 8.1 MVP (Client-Side Only)

No persistent data storage in MVP. All state is held in memory and lost on page refresh.

### 8.2 Version 2.0 Database Schema

#### Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255),  -- NULL for OAuth users
    display_name VARCHAR(100),
    avatar_url VARCHAR(500),
    auth_provider VARCHAR(50) DEFAULT 'email',  -- 'email', 'google', 'apple'
    auth_provider_id VARCHAR(255),
    storage_used_bytes BIGINT DEFAULT 0,
    storage_quota_bytes BIGINT DEFAULT 104857600,  -- 100MB default
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_login_at TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN DEFAULT TRUE
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_auth_provider ON users(auth_provider, auth_provider_id);
```

#### Projects Table
```sql
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    
    -- Original image reference
    original_image_key VARCHAR(500) NOT NULL,  -- S3 key
    original_image_size_bytes INTEGER,
    original_image_width INTEGER,
    original_image_height INTEGER,
    original_image_format VARCHAR(20),
    
    -- Generated output reference
    output_image_key VARCHAR(500),  -- S3 key
    
    -- Settings snapshot
    settings JSONB NOT NULL,
    /*
    {
        "bookSize": {"width": 8.5, "height": 11, "unit": "inches"},
        "gridColumns": 50,
        "gridRows": 66,
        "cellShape": "square",
        "colorCount": 24,
        "hideWhiteColor": false,
        "useLettersFor10Plus": false,
        "stroke": {"width": 0.07, "color": "#707070"},
        "font": {"family": "Arial", "color": "#707070"},
        "palette": [
            {"index": 1, "r": 132, "g": 40, "b": 56, "hex": "#842838", "name": "Crimson Red"},
            ...
        ]
    }
    */
    
    -- Metadata
    thumbnail_key VARCHAR(500),
    is_favorite BOOLEAN DEFAULT FALSE,
    tags VARCHAR(50)[],
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_projects_user_id ON projects(user_id);
CREATE INDEX idx_projects_created_at ON projects(created_at DESC);
CREATE INDEX idx_projects_tags ON projects USING GIN(tags);
```

#### Sessions Table (if not using managed auth)
```sql
CREATE TABLE sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    ip_address INET,
    user_agent TEXT
);

CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE INDEX idx_sessions_token_hash ON sessions(token_hash);
CREATE INDEX idx_sessions_expires_at ON sessions(expires_at);
```

### 8.3 Object Storage Structure (S3)

```
bucket-name/
├── users/
│   └── {user_id}/
│       ├── originals/
│       │   └── {project_id}_{timestamp}.{ext}
│       ├── outputs/
│       │   └── {project_id}_{timestamp}_output.png
│       └── thumbnails/
│           └── {project_id}_thumb.jpg
└── public/
    └── templates/
        └── {template_id}.json
```

---

## 9. API Specifications

### 9.1 MVP

No API required - all processing is client-side.

### 9.2 Version 2.0 REST API

#### Base URL
```
https://api.colorbynumber.app/v1
```

#### Authentication
All authenticated endpoints require Bearer token in header:
```
Authorization: Bearer {jwt_token}
```

#### Endpoints

##### Auth Endpoints

```
POST /auth/register
Request:
{
    "email": "user@example.com",
    "password": "securePassword123",
    "display_name": "John Doe"
}
Response: 201 Created
{
    "user": { "id": "uuid", "email": "...", "display_name": "..." },
    "token": "jwt_token",
    "expires_at": "2025-02-01T00:00:00Z"
}

POST /auth/login
Request:
{
    "email": "user@example.com",
    "password": "securePassword123"
}
Response: 200 OK
{
    "user": { ... },
    "token": "jwt_token",
    "expires_at": "..."
}

POST /auth/logout
Response: 204 No Content

POST /auth/forgot-password
Request: { "email": "user@example.com" }
Response: 200 OK { "message": "Reset email sent" }

POST /auth/reset-password
Request: { "token": "reset_token", "password": "newPassword123" }
Response: 200 OK

PUT /auth/change-password
Request: { "current_password": "...", "new_password": "..." }
Response: 200 OK

POST /auth/oauth/google
Request: { "id_token": "google_id_token" }
Response: 200 OK { "user": {...}, "token": "jwt_token" }
```

##### Project Endpoints

```
GET /projects
Query params: ?page=1&limit=20&sort=created_at&order=desc&tag=landscape
Response: 200 OK
{
    "projects": [ {...}, {...} ],
    "pagination": {
        "total": 45,
        "page": 1,
        "limit": 20,
        "pages": 3
    }
}

POST /projects
Request (multipart/form-data):
- file: (binary image data)
- name: "My Project"
- settings: (JSON string)
Response: 201 Created
{
    "project": { "id": "uuid", ... }
}

GET /projects/{id}
Response: 200 OK
{
    "project": {
        "id": "uuid",
        "name": "...",
        "original_image_url": "https://...",  // Signed URL
        "output_image_url": "https://...",
        "thumbnail_url": "https://...",
        "settings": {...},
        "created_at": "...",
        "updated_at": "..."
    }
}

PUT /projects/{id}
Request:
{
    "name": "Updated Name",
    "settings": {...}
}
Response: 200 OK

DELETE /projects/{id}
Response: 204 No Content

POST /projects/{id}/regenerate
Request: { "settings": {...} }  // Optional new settings
Response: 200 OK { "project": {...} }
```

##### User Endpoints

```
GET /users/me
Response: 200 OK { "user": {...} }

PUT /users/me
Request: { "display_name": "New Name" }
Response: 200 OK

GET /users/me/storage
Response: 200 OK
{
    "used_bytes": 52428800,
    "quota_bytes": 104857600,
    "usage_percent": 50
}
```

##### Upload Endpoints

```
POST /uploads/presigned-url
Request: { "filename": "image.jpg", "content_type": "image/jpeg" }
Response: 200 OK
{
    "upload_url": "https://s3.../presigned",
    "key": "users/{id}/originals/...",
    "expires_at": "..."
}
```

### 9.3 Error Response Format

```json
{
    "error": {
        "code": "VALIDATION_ERROR",
        "message": "Invalid file format",
        "details": {
            "field": "file",
            "allowed": ["image/jpeg", "image/png", "image/svg+xml"]
        }
    }
}
```

**Standard Error Codes:**
| Code | HTTP Status | Description |
|------|-------------|-------------|
| VALIDATION_ERROR | 400 | Request validation failed |
| UNAUTHORIZED | 401 | Missing or invalid token |
| FORBIDDEN | 403 | Insufficient permissions |
| NOT_FOUND | 404 | Resource not found |
| CONFLICT | 409 | Resource already exists |
| QUOTA_EXCEEDED | 413 | Storage quota exceeded |
| RATE_LIMITED | 429 | Too many requests |
| INTERNAL_ERROR | 500 | Server error |

---

## 10. Security Requirements

### 10.1 MVP Security

| ID | Requirement | Implementation |
|----|-------------|----------------|
| SEC-1.1 | No data leaves browser | All processing client-side |
| SEC-1.2 | Content Security Policy | Strict CSP headers |
| SEC-1.3 | HTTPS only | Enforce via headers |
| SEC-1.4 | File type validation | Check magic bytes, not just extension |
| SEC-1.5 | File size limits | Enforce 20MB max |

### 10.2 Version 2.0 Security

| ID | Requirement | Implementation |
|----|-------------|----------------|
| SEC-2.1 | Password hashing | bcrypt with cost factor 12 |
| SEC-2.2 | JWT security | Short expiry (1h), refresh tokens |
| SEC-2.3 | SQL injection prevention | Parameterized queries only |
| SEC-2.4 | XSS prevention | Output encoding, CSP |
| SEC-2.5 | CSRF protection | SameSite cookies, CSRF tokens |
| SEC-2.6 | Rate limiting | 100 req/min per user, 20 req/min for auth |
| SEC-2.7 | File upload security | Virus scanning, type validation |
| SEC-2.8 | S3 security | Private buckets, signed URLs only |
| SEC-2.9 | Secrets management | Environment variables, never in code |
| SEC-2.10 | Audit logging | Log auth events, project deletions |

### 10.3 Privacy Requirements

| ID | Requirement | Notes |
|----|-------------|-------|
| PRIV-1 | User can delete account | Cascades to all data |
| PRIV-2 | User can export data | GDPR compliance |
| PRIV-3 | Images are private by default | Never publicly accessible |
| PRIV-4 | No tracking without consent | Cookie consent for analytics |
| PRIV-5 | Privacy policy required | Before v2 launch |

---

## 11. Feature Phasing & Roadmap

### 11.1 Complexity Assessment

| Feature | Complexity | Effort Estimate | Dependencies |
|---------|------------|-----------------|--------------|
| **Core Image Processing** | Medium | 2-3 weeks | None |
| **Grid Generation & Rendering** | Medium | 1-2 weeks | Image processing |
| **Multiple Cell Shapes** | Medium | 1 week | Grid rendering |
| **Color Naming Algorithm** | Low | 3-5 days | Color quantization |
| **Export (PNG/PDF)** | Low-Medium | 1 week | Grid rendering |
| **UI/Controls** | Medium | 2 weeks | Core features |
| **Batch Processing** | Medium | 2 weeks | Core MVP complete |
| **User Authentication** | Medium-High | 2-3 weeks | Backend setup |
| **Cloud Storage** | High | 3-4 weeks | Auth, backend, S3 |
| **Database Integration** | Medium | 2 weeks | Backend setup |

### 11.2 Version Roadmap

#### Version 1.0 - MVP (Weeks 1-10)

**Goal:** Fully functional client-side application with all core features

| Week | Focus | Deliverables |
|------|-------|--------------|
| 1-2 | Foundation | Project setup, image upload, canvas rendering |
| 3-4 | Core Algorithm | Color quantization, color naming, grid generation |
| 5 | Cell Shapes | Square, circle, triangle, hexagon, diamond rendering |
| 6-7 | Output | Number rendering, legend, view modes (Color/Number/Palette) |
| 8 | Export | PNG, PDF export with book size formatting |
| 9 | UI Polish | All controls, settings panels, responsive design |
| 10 | Testing | Cross-browser testing, bug fixes, performance |

**Release Criteria:**
- [ ] All FR-1 through FR-13 "Must Have" items complete
- [ ] All 5 cell shapes working correctly
- [ ] Color names displaying for all palette colors
- [ ] Works on Chrome, Firefox, Safari (latest versions)
- [ ] Processes 5MP image in <8 seconds
- [ ] Export produces print-quality output at correct dimensions
- [ ] No critical bugs

#### Version 1.5 - Enhanced MVP (Weeks 11-14)

**Goal:** Quality-of-life improvements, batch preparation

| Week | Focus | Deliverables |
|------|-------|--------------|
| 11-12 | Multi-image | Multiple image selection, queue display |
| 13 | Settings | Additional book sizes, export options |
| 14 | Polish | Performance optimization, accessibility audit |

**Release Criteria:**
- [ ] Can select and queue multiple images
- [ ] WCAG 2.1 AA compliance
- [ ] Mobile-responsive design complete

#### Version 2.0 - Full Application (Weeks 15-26)

**Goal:** Backend infrastructure, user accounts, cloud storage, batch processing

| Week | Focus | Deliverables |
|------|-------|--------------|
| 15-16 | Backend Setup | Server infrastructure, database schema |
| 17-19 | Authentication | Registration, login, OAuth, password management |
| 20-22 | Storage | S3 integration, project CRUD, thumbnails |
| 23-24 | Batch Processing | Queue processing, ZIP export, progress tracking |
| 25-26 | Integration | Frontend-backend integration, testing |

**Release Criteria:**
- [ ] All FR-14, FR-15, FR-16 complete
- [ ] Change password functionality working
- [ ] Logout functionality working
- [ ] 99.5% uptime achieved
- [ ] Security audit passed
- [ ] Load testing for 1000 concurrent users

#### Version 3.0 - Community Features (Future)

**Goal:** Social features, educational content

- Public gallery
- Sharing links
- Template library
- Course/tutorial section
- Premium tiers (if applicable)

### 11.3 Feature Dependency Graph

```
                    ┌─────────────────┐
                    │  Image Upload   │
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
    ┌─────────▼─────┐ ┌──────▼──────┐ ┌─────▼─────┐
    │ Book Size Cfg │ │ Grid Config │ │Shape Select│
    └───────────────┘ └──────┬──────┘ └─────┬─────┘
                             │              │
                    ┌────────▼──────────────▼─┐
                    │   Color Quantizer       │
                    └────────┬────────────────┘
                             │
                    ┌────────▼────────┐
                    │  Color Namer    │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │ Grid Generator  │
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
    ┌─────────▼─────┐ ┌──────▼──────┐ ┌─────▼─────┐
    │   Renderer    │ │   Legend    │ │  Export   │
    │ (Color/Num)   │ │  (Palette)  │ │ (PNG/PDF) │
    └───────────────┘ └─────────────┘ └───────────┘
    
    ================== Version 2.0 ==================
    
    ┌─────────────────┐     ┌─────────────────┐
    │ Authentication  │────▶│  Cloud Storage  │
    └─────────────────┘     └─────────────────┘
                                    │
                            ┌───────▼───────┐
                            │ Batch Process │
                            └───────────────┘
```

---

## 12. Acceptance Criteria

### 12.1 MVP Acceptance Criteria

#### AC-1: Image Upload
```gherkin
Feature: Image Upload

Scenario: Successful single image upload via file picker
  Given the user is on the main page
  When the user clicks "Choose Files"
  And selects a valid JPEG image under 20MB
  Then the image should be added to the processing queue
  And the file count should display "1 file"

Scenario: Successful multiple image upload
  Given the user is on the main page
  When the user clicks "Choose Files"
  And selects 5 valid images
  Then all images should be added to the queue
  And the file count should display "5 files"

Scenario: Invalid file type rejection
  Given the user is on the main page
  When the user attempts to upload a .gif file
  Then an error message should display "Unsupported file format"
```

#### AC-2: Book Size Configuration
```gherkin
Feature: Book Size Configuration

Scenario: Selecting book size preset
  Given an image is uploaded
  When the user clicks "8×10" book size
  Then the grid dimensions should recalculate for 8×10 aspect ratio
  And the output should be configured for 8×10 inch export

Scenario: Book size affects grid dimensions
  Given an image is uploaded with 4:3 aspect ratio
  When the user selects "8.5×11" book size
  And selects "Medium" grid preset
  Then grid dimensions should approximately match 50×66 (adjusted for aspect ratio)
```

#### AC-3: Grid Configuration
```gherkin
Feature: Grid Configuration

Scenario: Selecting grid preset
  Given an image is uploaded
  When the user clicks "Detailed" grid preset
  Then the grid dimensions should display approximately "62×82"
  And the preview should update to show finer grid

Scenario: Grid dimensions shown
  Given an image is processed
  Then the view tabs should show dimensions like "(62×82)"
```

#### AC-4: Cell Shape Selection
```gherkin
Feature: Cell Shape Selection

Scenario: Changing cell shape
  Given an image is uploaded and processed with square cells
  When the user selects "Hexagon" from shape dropdown
  And clicks "Create"
  Then the output should render with hexagonal cells
  And cells should tessellate properly without gaps
```

#### AC-5: Color Palette Configuration
```gherkin
Feature: Color Palette Configuration

Scenario: Selecting color count
  Given an image is uploaded
  When the user selects "36 Colors" from dropdown
  And clicks "Create"
  Then the palette should contain exactly 36 colors
  And the color badges should show numbers 1-36

Scenario: Color naming
  Given processing is complete
  Then each palette color should display a human-readable name
  And each color should display its hex code

Scenario: Hide white color option
  Given processing is complete with white in palette
  When the user checks "Hide white color"
  And clicks "Create"
  Then white should be excluded from the palette
  And cell count should adjust accordingly

Scenario: Use letters for colors 10+
  Given processing is complete with 24 colors
  When the user checks "Use letters for colors 10+"
  And clicks "Create"
  Then colors 10-24 should display as A-O instead of numbers
```

#### AC-6: Stroke Configuration
```gherkin
Feature: Stroke Configuration

Scenario: Adjusting stroke width
  Given an image is processed
  When the user changes stroke width to 0.15
  And clicks "Create"
  Then grid lines should appear thicker in the output

Scenario: Changing stroke color
  Given an image is processed
  When the user changes stroke color to #000000
  And clicks "Create"
  Then grid lines should appear black in the output
```

#### AC-7: View Modes
```gherkin
Feature: Output Views

Scenario: Switching to Color view
  Given processing is complete
  When the user clicks "Color" tab
  Then cells should display filled with their assigned colors
  And numbers may or may not be visible (design choice)

Scenario: Switching to Number view
  Given processing is complete
  When the user clicks "Number" tab
  Then cells should display with white/light fill
  And each cell should show its assigned number
  And cell borders should be visible

Scenario: Switching to Palette view
  Given processing is complete
  When the user clicks "Palette" tab
  Then the full color legend should display
  And legend should show number, swatch, and color name for each color
```

#### AC-8: Export
```gherkin
Feature: Export

Scenario: Export to PNG at book size
  Given processing is complete with 8.5×11 book size selected
  When the user selects "PNG" format
  And clicks the download button
  Then a PNG file should download
  And the image dimensions should be appropriate for 8.5×11 at 300 DPI

Scenario: Export to PNG with transparency
  Given processing is complete
  When the user selects "PNG" format
  And checks "Transparent background" option
  And clicks the download button
  Then a PNG file should download with transparent background
  And only the grid lines and numbers should be opaque

Scenario: Export to JPEG
  Given processing is complete
  When the user selects "JPEG" format
  And sets quality to 85%
  And clicks the download button
  Then a JPEG file should download
  And the file size should be smaller than equivalent PNG

Scenario: Export to SVG (vector)
  Given processing is complete
  When the user selects "SVG" format
  And clicks the download button
  Then an SVG file should download
  And the file should contain vector paths (not embedded raster)
  And the output should be infinitely scalable without quality loss

Scenario: Export to EPS (vector)
  Given processing is complete
  When the user selects "EPS" format
  And clicks the download button
  Then an EPS file should download
  And the file should be compatible with professional design software

Scenario: Export to PDF
  Given processing is complete
  When the user selects "PDF" format
  And clicks the download button
  Then a PDF file should download
  And the PDF should be formatted for the selected book size
  And the grid and legend should both be included
```

### 12.2 Version 2.0 Acceptance Criteria

#### AC-9: Authentication
```gherkin
Feature: User Authentication

Scenario: User registration
  Given the user is on the registration page
  When they enter valid email, password, and display name
  And click "Create Account"
  Then the account should be created
  And the user should be logged in automatically

Scenario: Change password
  Given the user is logged in
  When they click "Change password"
  And enter current password and new password
  Then the password should be updated
  And the user should remain logged in

Scenario: Logout
  Given the user is logged in
  When they click "Logout"
  Then they should be logged out
  And redirected to the login page
```

#### AC-10: Batch Processing
```gherkin
Feature: Batch Processing

Scenario: Processing multiple images
  Given 18 images are uploaded
  When the user configures settings
  And clicks "Create"
  Then all 18 images should process with the same settings
  And progress should be shown for each image
  And "Images: 18" should display in the interface

Scenario: Exporting batch
  Given all batch images are processed
  When the user clicks "Download All"
  Then a ZIP file should download containing all outputs
```

---

## 13. Constraints & Assumptions

### 13.1 Constraints

| ID | Constraint | Impact | Mitigation |
|----|------------|--------|------------|
| C-1 | No external APIs for MVP | Must implement all image processing in-browser | Use well-tested algorithms, accept some quality limitations |
| C-2 | Browser memory limits | Large images may cause performance issues | Implement image resizing before processing, set max dimensions |
| C-3 | Canvas API limitations | Some advanced effects not possible | Design within Canvas capabilities |
| C-4 | PDF generation in browser | Limited styling options with jsPDF | Keep PDF layout simple, focus on functionality |
| C-5 | No budget for cloud services initially | Version 2.0 requires infrastructure investment | Plan for scalable architecture, use free tiers where possible |
| C-6 | Color naming accuracy | Limited to predefined color database | Use comprehensive color database with 100+ named colors |
| C-7 | EPS export in browser | True EPS generation is complex client-side | Offer SVG as primary vector format; EPS via server in v2 or as best-effort client conversion |

### 13.2 Assumptions

| ID | Assumption | Risk if Invalid |
|----|------------|-----------------|
| A-1 | Users have modern browsers with Canvas support | Older browsers won't work; provide graceful fallback message |
| A-2 | Most images will be <5MP | Larger images may timeout; need to add size warning |
| A-3 | Users accept client-side processing (no uploads) | Some users may prefer cloud processing for better results |
| A-4 | 48-color palette is sufficient for most use cases | May need to increase max in future |
| A-5 | English-only interface is acceptable for MVP | May lose international users; plan i18n architecture |
| A-6 | Users will have reliable internet for v2 cloud features | Need offline fallback or clear messaging |
| A-7 | Five cell shapes cover most use cases | May need to add more shapes based on user feedback |

### 13.3 Technical Risks

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Color quantization produces poor results | Medium | High | Test multiple algorithms, allow manual adjustment |
| Processing too slow on low-end devices | Medium | Medium | Add Web Worker support, show performance warnings |
| PDF export formatting issues | Low | Medium | Extensive cross-browser testing |
| Memory leaks in canvas operations | Low | High | Proper cleanup, memory monitoring in tests |
| Browser compatibility issues | Low | Medium | Test on all target browsers, use polyfills |
| Cell shape rendering inconsistencies | Medium | Medium | Thorough testing of all shapes at various sizes |

---

## 14. Glossary

| Term | Definition |
|------|------------|
| **Color Quantization** | The process of reducing the number of distinct colors in an image while maintaining visual similarity |
| **Median Cut Algorithm** | A color quantization algorithm that recursively divides the color space by splitting at the median of the most spread color channel |
| **K-Means Clustering** | An algorithm that partitions colors into K clusters by iteratively assigning points to the nearest centroid and recalculating centroids |
| **Color Palette** | The reduced set of colors extracted from an image, each assigned a number for the color-by-number output |
| **Grid Cell** | A single unit in the overlay grid; each cell is assigned one color from the palette |
| **Cell Shape** | The geometric form of each grid cell (square, circle, triangle, hexagon, or diamond) |
| **Book Size** | The physical dimensions of the intended print output (e.g., 8.5×11 inches) |
| **Color Name** | A human-readable label assigned to each palette color (e.g., "Crimson Red") |
| **Stroke** | The border/outline drawn around each grid cell |
| **LAB Color Space** | A color model designed to approximate human vision, where L = lightness, A = green-red, B = blue-yellow |
| **Euclidean Distance** | A measure of the straight-line distance between two points; used to compare color similarity |
| **Web Worker** | A JavaScript feature that runs scripts in background threads, preventing UI blocking during heavy computation |
| **Canvas API** | An HTML5 feature for drawing graphics via JavaScript, used for image manipulation and rendering |
| **Signed URL** | A time-limited URL that grants temporary access to a private cloud storage object |
| **JWT (JSON Web Token)** | A compact, URL-safe token format used for securely transmitting authentication information |
| **MVP (Minimum Viable Product)** | The version of a product with just enough features to satisfy early users and provide feedback for future development |
| **KDP** | Kindle Direct Publishing - Amazon's self-publishing platform, commonly used for coloring books |

---

## Document History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | January 2025 | [Author] | Initial draft |
| 2.0 | January 2025 | [Author] | Added features from competitor analysis: cell shapes, book sizes, color naming, stroke/font settings, view modes |

---

**End of Document**
