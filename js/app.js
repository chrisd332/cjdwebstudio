/**
 * CJD Web Studio — Main Interactive Controller
 * Handles:
 * 1. Mobile navigation drawer
 * 2. Portfolio category filtering
 * 3. Pricing card -> Intake form package auto-selection & smooth scroll
 * 4. Curated color palette presets + live HTML5 color swatch previewer
 * 5. Dynamic repeatable Website Section & per-section Image Upload builder
 * 6. Total upload size checker & downloadable JSON project brief backup
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     1. Mobile Navigation Toggle
     ========================================================================== */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  /* ==========================================================================
     2. Interactive Portfolio Category Filtering
     ========================================================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      // Update active button styling
      filterButtons.forEach((b) => {
        b.classList.remove('active', 'bg-emerald-500', 'text-obsidian');
        b.classList.add('bg-slatecard', 'text-slate-300', 'border', 'border-slateborder');
      });
      btn.classList.add('active', 'bg-emerald-500', 'text-obsidian');
      btn.classList.remove('bg-slatecard', 'text-slate-300', 'border', 'border-slateborder');

      // Filter cards
      portfolioCards.forEach((card) => {
        const categories = card.getAttribute('data-category') || '';
        if (filter === 'all' || categories.includes(filter)) {
          card.classList.remove('hidden-card');
          card.classList.add('animate-section-in');
        } else {
          card.classList.add('hidden-card');
          card.classList.remove('animate-section-in');
        }
      });
    });
  });

  /* ==========================================================================
     3. Sync Pricing & Portfolio CTA Buttons with Intake Form Package Dropdown
     ========================================================================== */
  const packageSelect = document.getElementById('packageSelect');
  const projectGoal = document.getElementById('projectGoal');
  const domainPlan = document.getElementById('domainPlan');
  const intakeSection = document.getElementById('intake');
  const selectPackageBtns = document.querySelectorAll('.select-package-btn');

  selectPackageBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedPkg = btn.getAttribute('data-select-package');
      if (packageSelect && selectedPkg) {
        packageSelect.value = selectedPkg;

        // Smartly sync Project Goal & Domain defaults based on selected tier
        if (selectedPkg.startsWith('Update:')) {
          if (projectGoal) projectGoal.value = 'Update / Edit My Existing Website';
          if (domainPlan) domainPlan.value = 'Existing live site (Requesting an update)';
        } else if (selectedPkg.startsWith('Tier 1')) {
          if (projectGoal) projectGoal.value = 'Interactive Resume / Job Search Portfolio';
        } else {
          if (projectGoal) projectGoal.value = 'Local Small Business Website';
        }
      }

      if (intakeSection) {
        intakeSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ==========================================================================
     4. Interactive Color Palette Picker & Live Mini-Preview
     ========================================================================== */
  const presets = {
    emerald: {
      bg: '#0B0F19',
      secondary: '#111827',
      primary: '#10B981',
      accent: '#22D3EE',
      textHeading: '#FFFFFF',
      textBody: '#CBD5E1',
      btnText: '#0B0F19'
    },
    ivory: {
      bg: '#FAF8F5',
      secondary: '#FFFFFF',
      primary: '#1C1917',
      accent: '#B45309',
      textHeading: '#1C1917',
      textBody: '#44403C',
      btnText: '#FFFFFF'
    },
    navy: {
      bg: '#0A192F',
      secondary: '#112240',
      primary: '#EAB308',
      accent: '#38BDF8',
      textHeading: '#F8FAFC',
      textBody: '#CBD5E1',
      btnText: '#0A192F'
    },
    purple: {
      bg: '#130E1F',
      secondary: '#1E1633',
      primary: '#A855F7',
      accent: '#F472B6',
      textHeading: '#FFFFFF',
      textBody: '#E2E8F0',
      btnText: '#FFFFFF'
    }
  };

  const colorBg = document.getElementById('colorBg');
  const colorSecondary = document.getElementById('colorSecondary');
  const colorPrimary = document.getElementById('colorPrimary');
  const colorAccent = document.getElementById('colorAccent');

  const hexBg = document.getElementById('hexBg');
  const hexSecondary = document.getElementById('hexSecondary');
  const hexPrimary = document.getElementById('hexPrimary');
  const hexAccent = document.getElementById('hexAccent');

  const paletteLivePreview = document.getElementById('paletteLivePreview');
  const previewInnerCard = document.getElementById('previewInnerCard');
  const previewTag = document.getElementById('previewTag');
  const previewHeading = document.getElementById('previewHeading');
  const previewBody = document.getElementById('previewBody');
  const previewBtn = document.getElementById('previewBtn');
  const presetBtns = document.querySelectorAll('.preset-btn');

  // Helper to determine legible text contrast for custom hex colors
  function getContrastYIQ(hexcolor) {
    const cleanHex = hexcolor.replace('#', '');
    const r = parseInt(cleanHex.substr(0, 2), 16);
    const g = parseInt(cleanHex.substr(2, 2), 16);
    const b = parseInt(cleanHex.substr(4, 2), 16);
    const yiq = (r * 299 + g * 587 + b * 114) / 1000;
    return yiq >= 145 ? '#0B0F19' : '#FFFFFF';
  }

  function updatePalettePreview() {
    const bg = colorBg.value.toUpperCase();
    const sec = colorSecondary.value.toUpperCase();
    const pri = colorPrimary.value.toUpperCase();
    const acc = colorAccent.value.toUpperCase();

    hexBg.textContent = bg;
    hexSecondary.textContent = sec;
    hexPrimary.textContent = pri;
    hexAccent.textContent = acc;

    paletteLivePreview.style.backgroundColor = bg;
    previewInnerCard.style.backgroundColor = sec;
    previewTag.style.color = acc;
    previewHeading.style.color = getContrastYIQ(sec);
    previewBody.style.color = getContrastYIQ(sec);
    previewBtn.style.backgroundColor = pri;
    previewBtn.style.color = getContrastYIQ(pri);
  }

  [colorBg, colorSecondary, colorPrimary, colorAccent].forEach((input) => {
    input.addEventListener('input', () => {
      // Clear preset highlight when user picks custom colors
      presetBtns.forEach((b) => {
        b.classList.remove('border-2', 'border-emerald-500');
        b.classList.add('border', 'border-slateborder');
      });
      updatePalettePreview();
    });
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const presetKey = btn.getAttribute('data-preset');
      const theme = presets[presetKey];
      if (!theme) return;

      presetBtns.forEach((b) => {
        b.classList.remove('border-2', 'border-emerald-500');
        b.classList.add('border', 'border-slateborder');
      });
      btn.classList.remove('border', 'border-slateborder');
      btn.classList.add('border-2', 'border-emerald-500');

      colorBg.value = theme.bg;
      colorSecondary.value = theme.secondary;
      colorPrimary.value = theme.primary;
      colorAccent.value = theme.accent;

      updatePalettePreview();
    });
  });

  /* ==========================================================================
     5. Dynamic Website Sections & Per-Section Image Upload Builder
     ========================================================================== */
  const sectionsContainer = document.getElementById('sectionsContainer');
  const addSectionBtn = document.getElementById('addSectionBtn');
  const fileSizeWarning = document.getElementById('fileSizeWarning');

  const sectionPlaceholders = [
    { title: 'About Me / Brand Story', copy: 'Share your background, mission, or qualifications...' },
    { title: 'Services / Experience', copy: 'List your services, rates, or past work roles...' },
    { title: 'Portfolio / Gallery', copy: 'Describe the projects, photos, or case studies to showcase...' },
    { title: 'Testimonials / FAQ', copy: 'Add client reviews or frequently asked questions...' }
  ];

  function reindexSections() {
    const blocks = sectionsContainer.querySelectorAll('.section-block');
    blocks.forEach((block, idx) => {
      const num = idx + 1;
      block.setAttribute('data-section-index', num);

      const badge = block.querySelector('.section-badge');
      if (badge) badge.textContent = `Section #${num}`;

      const titleInput = block.querySelector('.section-title-input');
      if (titleInput) titleInput.name = `Section_${num}_Title`;

      const fileInput = block.querySelector('.section-file-input');
      if (fileInput) fileInput.name = `Section_${num}_Images`;

      const contentInput = block.querySelector('.section-content-input');
      if (contentInput) contentInput.name = `Section_${num}_Content`;
    });
  }

  function checkTotalUploadSize() {
    const allFileInputs = sectionsContainer.querySelectorAll('.section-file-input');
    let totalBytes = 0;

    allFileInputs.forEach((input) => {
      if (input.files && input.files.length > 0) {
        Array.from(input.files).forEach((file) => {
          totalBytes += file.size;
        });
      }
    });

    const nineMB = 9 * 1024 * 1024;
    if (totalBytes > nineMB) {
      fileSizeWarning.classList.remove('hidden');
    } else {
      fileSizeWarning.classList.add('hidden');
    }
  }

  function attachFilePreviewListener(block) {
    const fileInput = block.querySelector('.section-file-input');
    const previewGrid = block.querySelector('.image-preview-grid');

    fileInput.addEventListener('change', () => {
      previewGrid.innerHTML = '';
      const files = Array.from(fileInput.files || []);

      if (files.length === 0) {
        previewGrid.classList.add('hidden');
        previewGrid.classList.remove('grid');
        checkTotalUploadSize();
        return;
      }

      previewGrid.classList.remove('hidden');
      previewGrid.classList.add('grid');

      files.forEach((file) => {
        if (!file.type.startsWith('image/')) return;

        const reader = new FileReader();
        reader.onload = (e) => {
          const thumbWrapper = document.createElement('div');
          thumbWrapper.className = 'relative rounded-lg overflow-hidden border border-slateborder bg-slatecard aspect-square group';

          const img = document.createElement('img');
          img.src = e.target.result;
          img.alt = file.name;
          img.className = 'w-full h-full object-cover';

          const caption = document.createElement('div');
          caption.className = 'absolute inset-x-0 bottom-0 bg-obsidian/85 px-1.5 py-0.5 text-[10px] font-mono text-slate-300 truncate';
          caption.textContent = file.name;

          thumbWrapper.appendChild(img);
          thumbWrapper.appendChild(caption);
          previewGrid.appendChild(thumbWrapper);
        };
        reader.readAsDataURL(file);
      });

      checkTotalUploadSize();
    });
  }

  // Initialize listener on Section #1
  const initialSection = sectionsContainer.querySelector('.section-block');
  if (initialSection) {
    attachFilePreviewListener(initialSection);
  }

  // Add New Section Handler
  addSectionBtn.addEventListener('click', () => {
    const currentCount = sectionsContainer.querySelectorAll('.section-block').length;
    const nextNum = currentCount + 1;
    const hint = sectionPlaceholders[(nextNum - 2) % sectionPlaceholders.length];

    const newBlock = document.createElement('div');
    newBlock.className = 'section-block bg-obsidian border border-slateborder rounded-xl p-5 space-y-4 animate-section-in';
    newBlock.setAttribute('data-section-index', nextNum);

    newBlock.innerHTML = `
      <div class="flex items-center justify-between">
        <span class="section-badge text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">Section #${nextNum}</span>
        <button type="button" class="remove-section-btn text-xs font-mono text-rose-400 hover:text-rose-300 flex items-center gap-1">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
          <span>Remove Section</span>
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-semibold text-slate-300 mb-1.5">Section Title / Topic *</label>
          <input type="text" name="Section_${nextNum}_Title" required placeholder="e.g., ${hint.title}"
                 class="section-title-input w-full px-3.5 py-2.5 rounded-lg bg-slatecard border border-slateborder text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm" />
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-300 mb-1.5">Attach Images / Logos for This Section</label>
          <input type="file" name="Section_${nextNum}_Images" accept="image/*" multiple
                 class="section-file-input block w-full text-xs text-slate-400 file:mr-3 file:py-2 file:px-3.5 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-emerald-500/15 file:text-emerald-400 hover:file:bg-emerald-500/25 cursor-pointer bg-slatecard border border-slateborder rounded-lg p-1" />
        </div>
      </div>

      <div>
        <label class="block text-xs font-semibold text-slate-300 mb-1.5">Text / Information to Include (or Edits Requested) *</label>
        <textarea name="Section_${nextNum}_Content" rows="3" required placeholder="${hint.copy}"
                  class="section-content-input w-full px-3.5 py-2.5 rounded-lg bg-slatecard border border-slateborder text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm"></textarea>
      </div>

      <div class="image-preview-grid hidden grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3 pt-2"></div>
    `;

    sectionsContainer.appendChild(newBlock);
    attachFilePreviewListener(newBlock);

    const removeBtn = newBlock.querySelector('.remove-section-btn');
    removeBtn.addEventListener('click', () => {
      newBlock.remove();
      reindexSections();
      checkTotalUploadSize();
    });
  });

  /* ==========================================================================
     6. Dynamic Email Subject Line & Client-Side JSON Brief Export Fallback
     ========================================================================== */
  const intakeForm = document.getElementById('projectIntakeForm');
  const formSubject = document.getElementById('formSubject');
  const downloadJsonBtn = document.getElementById('downloadJsonBtn');

  function collectProjectBriefObject() {
    const sections = [];
    sectionsContainer.querySelectorAll('.section-block').forEach((block, idx) => {
      const title = block.querySelector('.section-title-input')?.value || '';
      const content = block.querySelector('.section-content-input')?.value || '';
      const files = Array.from(block.querySelector('.section-file-input')?.files || []).map((f) => ({
        fileName: f.name,
        fileSizeKB: Math.round(f.size / 1024),
        fileType: f.type
      }));

      sections.push({
        sectionNumber: idx + 1,
        title,
        content,
        attachedImages: files
      });
    });

    return {
      submittedAt: new Date().toISOString(),
      studio: 'CJD Web Studio',
      client: {
        name: document.getElementById('clientName').value,
        email: document.getElementById('clientEmail').value,
        phone: document.getElementById('clientPhone').value,
        brandOrPortfolioName: document.getElementById('brandName').value
      },
      packageAndDomain: {
        selectedPackage: packageSelect.value,
        projectGoal: projectGoal.value,
        domainName: document.getElementById('domainName').value,
        domainSetupPlan: domainPlan.value
      },
      brandPalette: {
        background: colorBg.value,
        secondarySurface: colorSecondary.value,
        primaryBrand: colorPrimary.value,
        accentHighlight: colorAccent.value
      },
      websiteSections: sections,
      publicContactAndSocials: {
        displayContact: document.getElementById('publicContactEmail').value,
        location: document.getElementById('publicLocation').value,
        linkedIn: document.getElementById('socialLinkedIn').value,
        githubOrPortfolio: document.getElementById('socialGitHub').value,
        instagram: document.getElementById('socialInstagram').value,
        xTwitter: document.getElementById('socialX').value,
        tiktok: document.getElementById('socialTikTok').value,
        youtubeOrOther: document.getElementById('socialYouTube').value
      },
      additionalNotes: document.getElementById('additionalNotes').value
    };
  }

  // Update hidden email subject line before native multipart/form-data submit
  intakeForm.addEventListener('submit', () => {
    const clientNameVal = document.getElementById('clientName').value.trim() || 'New Client';
    const pkgVal = packageSelect.value;
    formSubject.value = `[CJD Web Studio] ${pkgVal} — ${clientNameVal}`;
  });

  // Download JSON Brief Fallback
  downloadJsonBtn.addEventListener('click', () => {
    const briefData = collectProjectBriefObject();
    const jsonString = JSON.stringify(briefData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const safeBrand = (briefData.client.brandOrPortfolioName || 'project')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const a = document.createElement('a');
    a.href = url;
    a.download = `cjd-web-studio-brief-${safeBrand || 'client'}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });
});