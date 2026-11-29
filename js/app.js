/**
 * CJD Web Studio — Unified Multi-Page Controller (index.html + intake.html)
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     1. Mobile Navigation Toggle (index.html)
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
     2. Interactive Portfolio Category Filtering (index.html)
     ========================================================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  if (filterButtons.length > 0 && portfolioCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        filterButtons.forEach((b) => {
          b.classList.remove('active', 'bg-emerald-500', 'text-obsidian');
          b.classList.add('bg-slatecard', 'text-slate-300', 'border', 'border-slateborder');
        });
        btn.classList.add('active', 'bg-emerald-500', 'text-obsidian');
        btn.classList.remove('bg-slatecard', 'text-slate-300', 'border', 'border-slateborder');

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
  }

  /* ==========================================================================
     3. Dedicated Intake Wizard Logic (intake.html)
     ========================================================================== */
  const intakeForm = document.getElementById('projectIntakeForm');
  if (!intakeForm) return;

  const packageSelect = document.getElementById('packageSelect');
  const projectGoal = document.getElementById('projectGoal');
  const domainPlan = document.getElementById('domainPlan');
  const liveEstimatePrice = document.getElementById('liveEstimatePrice');
  const liveEstimateNote = document.getElementById('liveEstimateNote');

  const urlPackageMap = {
    tier1: 'Tier 1: Career & Resume Launchpad ($149)',
    tier2: 'Tier 2: Small Business & Brand Starter ($349)',
    tier3: 'Tier 3: Pro Showcase & Custom Web Build ($699+)',
    update35: 'Update: Quick Content & Photo Refresh ($35)',
    update50: 'Update: Section Addition & Layout Adjustment ($50)',
    update70: 'Update: Feature & New Page Expansion ($70)'
  };

  function updateLiveEstimate() {
    const selectedOpt = packageSelect.options[packageSelect.selectedIndex];
    const basePrice = parseInt(selectedOpt?.getAttribute('data-price') || '349', 10);
    const hasFreeDomain = selectedOpt?.getAttribute('data-free-domain') === 'true';

    const domainOpt = domainPlan.options[domainPlan.selectedIndex];
    const domainAddon = parseInt(domainOpt?.getAttribute('data-addon') || '0', 10);

    const appliedDomainFee = hasFreeDomain ? 0 : domainAddon;
    const total = basePrice + appliedDomainFee;
    const isPlus = selectedOpt?.value.includes('699+');

    liveEstimatePrice.textContent = `$${total}${isPlus ? '+' : ''}`;

    if (selectedOpt?.value.startsWith('Update:')) {
      liveEstimateNote.textContent = 'Flat-rate edit • 24–48 hr turnaround';
    } else if (hasFreeDomain && domainAddon > 0) {
      liveEstimateNote.textContent = 'Includes FREE Domain DNS Setup ($25 value)';
    } else if (!hasFreeDomain && appliedDomainFee > 0) {
      liveEstimateNote.textContent = `Includes $${basePrice} build + $${appliedDomainFee} DNS setup`;
    } else {
      liveEstimateNote.textContent = 'No monthly fees • 100% code ownership';
    }
  }

  const params = new URLSearchParams(window.location.search);
  const pkgParam = params.get('package');
  if (pkgParam && urlPackageMap[pkgParam]) {
    packageSelect.value = urlPackageMap[pkgParam];

    if (pkgParam.startsWith('update')) {
      projectGoal.value = 'Update / Edit My Existing Website';
      domainPlan.value = 'Existing live site (Requesting an update)';
    } else if (pkgParam === 'tier1') {
      projectGoal.value = 'Interactive Resume / Job Search Portfolio';
    } else {
      projectGoal.value = 'Local Small Business Website';
    }
  }

  packageSelect.addEventListener('change', () => {
    updateLiveEstimate();
    refreshGeminiPrompt();
  });

  domainPlan.addEventListener('change', () => {
    updateLiveEstimate();
    refreshGeminiPrompt();
  });

  updateLiveEstimate();

  /* ==========================================================================
     4. LinkedIn Fast-Track Toggle, Fail-Safe Detection & Sync
     ========================================================================== */
  const linkedinToggle = document.getElementById('linkedinAutoFillToggle');
  const linkedinPanel = document.getElementById('linkedinFastTrackPanel');
  const fastTrackLinkedInUrl = document.getElementById('fastTrackLinkedInUrl');
  const fastTrackResumePdf = document.getElementById('fastTrackResumePdf');
  const fastTrackPastedProfile = document.getElementById('fastTrackPastedProfile');
  const linkedinFallbackStatus = document.getElementById('linkedinFallbackStatus');
  const hiddenLinkedInFallback = document.getElementById('hiddenLinkedInFallback');
  const socialLinkedIn = document.getElementById('socialLinkedIn');
  const section1Content = document.getElementById('section1Content');
  const sectionsHelperText = document.getElementById('sectionsHelperText');
  const sectionRequiredMarks = document.querySelectorAll('.section-required-mark');

  function evaluateLinkedInFailSafe() {
    if (!linkedinToggle.checked) {
      if (linkedinFallbackStatus) linkedinFallbackStatus.textContent = '';
      if (hiddenLinkedInFallback) hiddenLinkedInFallback.value = 'Not Applicable';
      return {
        needsManualCheck: false,
        statusMessage: 'Not Applicable'
      };
    }

    const hasPastedText = Boolean(fastTrackPastedProfile.value.trim());
    const hasUploadedDoc = Boolean(fastTrackResumePdf.files && fastTrackResumePdf.files.length > 0);
    const hasSectionContent = Boolean(section1Content.value.trim());

    if (hasPastedText || hasUploadedDoc || hasSectionContent) {
      const sources = [];
      if (hasPastedText) sources.push('Pasted LinkedIn text');
      if (hasUploadedDoc) sources.push('Uploaded resume/PDF');
      if (hasSectionContent) sources.push('Section #1 text');

      const msg = `Backup data included (${sources.join(' + ')}) — low fallback risk.`;
      if (linkedinFallbackStatus) {
        linkedinFallbackStatus.textContent = msg;
        linkedinFallbackStatus.className = 'mt-1.5 text-[11px] font-mono text-emerald-400';
      }
      if (hiddenLinkedInFallback) {
        hiddenLinkedInFallback.value = `Backup Provided: ${sources.join(', ')}`;
      }

      return {
        needsManualCheck: false,
        statusMessage: `Backup Provided: ${sources.join(', ')}`
      };
    }

    const alertMsg = 'FAIL-SAFE ACTIVE: URL-only submission — Chris will be notified to manually copy the LinkedIn page if restricted.';
    if (linkedinFallbackStatus) {
      linkedinFallbackStatus.textContent = alertMsg;
      linkedinFallbackStatus.className = 'mt-1.5 text-[11px] font-mono text-amber-300';
    }
    if (hiddenLinkedInFallback) {
      hiddenLinkedInFallback.value = 'ACTION REQUIRED: LinkedIn URL only — manually open & copy profile if blocked/private.';
    }

    return {
      needsManualCheck: true,
      statusMessage: 'ACTION REQUIRED: LinkedIn URL only — manually open & copy profile if blocked/private.'
    };
  }

  function syncLinkedInMode() {
    const isEnabled = linkedinToggle.checked;

    if (isEnabled) {
      linkedinPanel.classList.remove('hidden');
      fastTrackLinkedInUrl.setAttribute('required', 'required');
      section1Content.removeAttribute('required');
      section1Content.placeholder = 'Optional because LinkedIn Fast-Track is enabled—add any extra bio notes here if desired.';
      sectionsHelperText.textContent = 'LinkedIn Fast-Track is active! If LinkedIn blocks automatic reading, I am automatically alerted to manually copy your profile.';
      sectionRequiredMarks.forEach((mark) => mark.classList.add('hidden'));
    } else {
      linkedinPanel.classList.add('hidden');
      fastTrackLinkedInUrl.removeAttribute('required');
      section1Content.setAttribute('required', 'required');
      section1Content.placeholder = 'Write the headline, bio, bullet points, or exact text changes you want displayed in this section...';
      sectionsHelperText.textContent = 'Add every section you want built (or edited) and attach photos/logos directly to each section.';
      sectionRequiredMarks.forEach((mark) => mark.classList.remove('hidden'));
    }

    evaluateLinkedInFailSafe();
    refreshGeminiPrompt();
  }

  linkedinToggle.addEventListener('change', syncLinkedInMode);

  fastTrackLinkedInUrl.addEventListener('input', () => {
    if (socialLinkedIn && !socialLinkedIn.value) {
      socialLinkedIn.value = fastTrackLinkedInUrl.value;
    }
    evaluateLinkedInFailSafe();
    refreshGeminiPrompt();
  });

  fastTrackPastedProfile.addEventListener('input', () => {
    evaluateLinkedInFailSafe();
    refreshGeminiPrompt();
  });

  fastTrackResumePdf.addEventListener('change', () => {
    checkTotalUploadSize();
    evaluateLinkedInFailSafe();
    refreshGeminiPrompt();
  });

  /* ==========================================================================
     5. Expanded Color Palette Presets, Font Moods & Live Mini-Preview
     ========================================================================== */
  const presets = {
    emerald: { bg: '#0B0F19', secondary: '#111827', primary: '#10B981', accent: '#22D3EE' },
    ivory: { bg: '#FAF8F5', secondary: '#FFFFFF', primary: '#1C1917', accent: '#B45309' },
    navy: { bg: '#0A192F', secondary: '#112240', primary: '#EAB308', accent: '#38BDF8' },
    purple: { bg: '#130E1F', secondary: '#1E1633', primary: '#A855F7', accent: '#F472B6' },
    sage: { bg: '#F2F5F3', secondary: '#FFFFFF', primary: '#2F5241', accent: '#6B9080' },
    terracotta: { bg: '#FDF6F0', secondary: '#FFFBF7', primary: '#C2410C', accent: '#EA580C' },
    crimson: { bg: '#111111', secondary: '#1C1917', primary: '#EF4444', accent: '#F59E0B' },
    oceanic: { bg: '#082F49', secondary: '#0C4A6E', primary: '#38BDF8', accent: '#FDE68A' }
  };

  const designVibe = document.getElementById('designVibe');
  const fontPreference = document.getElementById('fontPreference');
  const siteStructure = document.getElementById('siteStructure');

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

    const selectedFontOpt = fontPreference?.options[fontPreference.selectedIndex];
    const headingFont = selectedFontOpt?.getAttribute('data-heading-font') || "'Plus Jakarta Sans', sans-serif";
    const bodyFont = selectedFontOpt?.getAttribute('data-body-font') || "'Inter', sans-serif";

    const vibeVal = designVibe?.value || '';
    const isSwissOrBold = vibeVal.includes('Swiss') || vibeVal.includes('Bold');

    paletteLivePreview.style.backgroundColor = bg;
    paletteLivePreview.style.borderRadius = isSwissOrBold ? '0.25rem' : '0.75rem';
    previewInnerCard.style.backgroundColor = sec;
    previewInnerCard.style.borderRadius = isSwissOrBold ? '0.25rem' : '0.5rem';
    previewBtn.style.borderRadius = isSwissOrBold ? '0.125rem' : '0.375rem';

    previewTag.style.color = acc;
    previewHeading.style.color = getContrastYIQ(sec);
    previewHeading.style.fontFamily = headingFont;
    previewBody.style.color = getContrastYIQ(sec);
    previewBody.style.fontFamily = bodyFont;
    previewBtn.style.backgroundColor = pri;
    previewBtn.style.color = getContrastYIQ(pri);
    previewBtn.style.fontFamily = bodyFont;

    refreshGeminiPrompt();
  }

  [colorBg, colorSecondary, colorPrimary, colorAccent].forEach((input) => {
    input.addEventListener('input', () => {
      presetBtns.forEach((b) => {
        b.classList.remove('border-2', 'border-emerald-500');
        b.classList.add('border', 'border-slateborder');
      });
      updatePalettePreview();
    });
  });

  [designVibe, fontPreference, siteStructure].forEach((sel) => {
    sel?.addEventListener('change', updatePalettePreview);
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
     6. Dynamic Website Sections & Per-Section Image Upload Builder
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
    refreshGeminiPrompt();
  }

  function checkTotalUploadSize() {
    const allFileInputs = intakeForm.querySelectorAll('input[type="file"]');
    let totalBytes = 0;

    allFileInputs.forEach((input) => {
      if (input.files && input.files.length > 0) {
        Array.from(input.files).forEach((file) => {
          totalBytes += file.size;
        });
      }
    });

    if (totalBytes > 9 * 1024 * 1024) {
      fileSizeWarning.classList.remove('hidden');
    } else {
      fileSizeWarning.classList.add('hidden');
    }
  }

  function attachSectionListeners(block) {
    const fileInput = block.querySelector('.section-file-input');
    const previewGrid = block.querySelector('.image-preview-grid');
    const titleInput = block.querySelector('.section-title-input');
    const contentInput = block.querySelector('.section-content-input');

    [titleInput, contentInput].forEach((el) => {
      el.addEventListener('input', () => {
        evaluateLinkedInFailSafe();
        refreshGeminiPrompt();
      });
    });

    fileInput.addEventListener('change', () => {
      previewGrid.innerHTML = '';
      const files = Array.from(fileInput.files || []);

      if (files.length === 0) {
        previewGrid.classList.add('hidden');
        previewGrid.classList.remove('grid');
        checkTotalUploadSize();
        refreshGeminiPrompt();
        return;
      }

      previewGrid.classList.remove('hidden');
      previewGrid.classList.add('grid');

      files.forEach((file) => {
        if (!file.type.startsWith('image/')) return;

        const reader = new FileReader();
        reader.onload = (e) => {
          const thumbWrapper = document.createElement('div');
          thumbWrapper.className = 'relative rounded-lg overflow-hidden border border-slateborder bg-slatecard aspect-square';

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
      refreshGeminiPrompt();
    });
  }

  const initialSection = sectionsContainer.querySelector('.section-block');
  if (initialSection) {
    attachSectionListeners(initialSection);
  }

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
    attachSectionListeners(newBlock);

    const removeBtn = newBlock.querySelector('.remove-section-btn');
    removeBtn.addEventListener('click', () => {
      newBlock.remove();
      reindexSections();
      checkTotalUploadSize();
    });

    refreshGeminiPrompt();
  });

  /* ==========================================================================
     7. Auto-Generated Gemini Master Build Prompt + JSON Export + Form Submit
     ========================================================================== */
  const geminiPromptPreview = document.getElementById('geminiPromptPreview');
  const hiddenGeminiPrompt = document.getElementById('hiddenGeminiPrompt');
  const formSubject = document.getElementById('formSubject');
  const downloadJsonBtn = document.getElementById('downloadJsonBtn');

  function collectProjectBriefObject() {
    const failSafeState = evaluateLinkedInFailSafe();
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

    const resumeFiles = Array.from(fastTrackResumePdf?.files || []).map((f) => ({
      fileName: f.name,
      fileSizeKB: Math.round(f.size / 1024),
      fileType: f.type
    }));

    return {
      submittedAt: new Date().toISOString(),
      studio: 'CJD Web Studio',
      client: {
        name: document.getElementById('clientName').value,
        email: document.getElementById('clientEmail').value,
        phone: document.getElementById('clientPhone').value,
        brandOrPortfolioName: document.getElementById('brandName').value
      },
      linkedinFastTrack: {
        enabled: linkedinToggle.checked,
        profileUrl: fastTrackLinkedInUrl.value,
        failSafeAlert: failSafeState.statusMessage,
        attachedResumeFiles: resumeFiles,
        pastedProfileText: fastTrackPastedProfile.value
      },
      packageAndDomain: {
        selectedPackage: packageSelect.value,
        projectGoal: projectGoal.value,
        domainName: document.getElementById('domainName').value,
        domainSetupPlan: domainPlan.value
      },
      designAndLongevity: {
        visualAesthetic: designVibe.value,
        typography: fontPreference.value,
        layoutStructure: siteStructure.value,
        targetAudience: document.getElementById('targetAudience').value,
        primaryVisitorCta: document.getElementById('primaryCtaAction').value,
        seoKeywordsAndCity: document.getElementById('seoKeywords').value,
        longevityPlan: document.getElementById('longevityPlan').value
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
        linkedIn: socialLinkedIn.value || fastTrackLinkedInUrl.value,
        githubOrPortfolio: document.getElementById('socialGitHub').value,
        instagram: document.getElementById('socialInstagram').value,
        xTwitter: document.getElementById('socialX').value,
        tiktok: document.getElementById('socialTikTok').value,
        youtubeOrOther: document.getElementById('socialYouTube').value
      },
      additionalNotes: document.getElementById('additionalNotes').value
    };
  }

  function buildGeminiEngineeringPrompt(data) {
    const failSafeState = evaluateLinkedInFailSafe();
    const sectionLines = data.websiteSections
      .map((s) => {
        const imgList = s.attachedImages.length > 0
          ? s.attachedImages.map((i) => i.fileName).join(', ')
          : 'None attached';
        return `  ${s.sectionNumber}. [${s.title || 'Untitled Section'}]\n     - Copy/Details: ${s.content || '(Auto-populate from LinkedIn / attached resume)'}\n     - Attached Assets: ${imgList}`;
      })
      .join('\n');

    const linkedinInstructionBlock = data.linkedinFastTrack.enabled
      ? `\n### LINKEDIN AUTO-EXTRACTION DIRECTIVE (FAST-TRACK ENABLED)\n- Primary Source LinkedIn URL: ${data.linkedinFastTrack.profileUrl || 'Not provided'}\n- Fail-Safe Status: ${failSafeState.statusMessage}\n- Attached Resume/CV File(s): ${data.linkedinFastTrack.attachedResumeFiles.length > 0 ? data.linkedinFastTrack.attachedResumeFiles.map((f) => f.fileName).join(', ') : 'None attached'}\n- Instruction: Review the client's LinkedIn profile URL (and attached resume/pasted text below) to automatically extract and structure their Hero Headline, Professional Summary/About, Work Experience timeline, Education, Certifications, Featured Projects, and Technical/Core Skills into polished, recruiter-ready website sections.\n- Manual Copy Fail-Safe: ${failSafeState.needsManualCheck ? 'If LinkedIn blocks automated access or requires sign-in, pause extraction and prompt Christopher to open the URL in a browser, copy the profile text (Ctrl+A / Ctrl+C), and paste it here.' : 'Backup resume/profile content is already available above.'}\n- Pasted LinkedIn Profile Text:\n${data.linkedinFastTrack.pastedProfileText ? data.linkedinFastTrack.pastedProfileText : '(None pasted — inspect LinkedIn URL or attached resume file)'}\n`
      : '';

    return `Act as a Senior Full-Stack Web Developer and UI/UX Architect. Build a complete, production-ready, accessible, and SEO-optimized website repository for "${data.client.brandOrPortfolioName || '[Client Brand Name]'}" (${data.packageAndDomain.projectGoal}).
${linkedinInstructionBlock}
### 1. Project Scope & Target Audience
- Service Tier: ${data.packageAndDomain.selectedPackage}
- Domain Target: ${data.packageAndDomain.domainName || 'TBD'} (${data.packageAndDomain.domainSetupPlan})
- Target Audience: ${data.designAndLongevity.targetAudience || 'Recruiters, hiring managers, & prospective clients'}
- Primary Conversion Goal (#1 CTA): ${data.designAndLongevity.primaryVisitorCta}
- Local/Niche SEO Keywords: ${data.designAndLongevity.seoKeywordsAndCity || 'N/A'}

### 2. Visual System, Typography & Color Palette
- Aesthetic Direction: ${data.designAndLongevity.visualAesthetic}
- Typography Pairing: ${data.designAndLongevity.typography}
- Layout Architecture: ${data.designAndLongevity.layoutStructure}
- Exact Hex Palette:
  * Background: ${data.brandPalette.background}
  * Surface / Cards: ${data.brandPalette.secondarySurface}
  * Primary Brand: ${data.brandPalette.primaryBrand}
  * Accent Highlight: ${data.brandPalette.accentHighlight}

### 3. Additional Custom Page Sections & Assets
${sectionLines}

### 4. Public Contact & Social Integrations
- Display Contact: ${data.publicContactAndSocials.displayContact || data.client.email || 'TBD'}
- Location: ${data.publicContactAndSocials.location || 'N/A'}
- LinkedIn: ${data.publicContactAndSocials.linkedIn || 'N/A'}
- GitHub/Portfolio: ${data.publicContactAndSocials.githubOrPortfolio || 'N/A'}
- Instagram: ${data.publicContactAndSocials.instagram || 'N/A'}
- X/Twitter: ${data.publicContactAndSocials.xTwitter || 'N/A'}
- TikTok: ${data.publicContactAndSocials.tiktok || 'N/A'}
- YouTube/Booking: ${data.publicContactAndSocials.youtubeOrOther || 'N/A'}
- Additional Client Notes: ${data.additionalNotes || 'None'}

### 5. Longevity, Maintainability & Code Quality Standards
- Upkeep Strategy: ${data.designAndLongevity.longevityPlan}
- Technical Requirements:
  1. Deliver semantic HTML5, responsive Tailwind CSS, and clean modular Vanilla JS (zero build-step lock-in so it deploys cleanly to GitHub Pages, Vercel, or Netlify).
  2. Store repeatable items (experience entries, services, portfolio cards, skills, testimonials, social links) in a clean, well-commented JavaScript configuration object (js/site-data.js) so future $35–$70 content updates take minutes without touching layout HTML.
  3. Include complete SEO meta tags, Open Graph social preview tags, accessible ARIA labels, WCAG AA contrast compliance, lazy-loaded images, and a clear README.md with deployment steps.`;
  }

  function refreshGeminiPrompt() {
    const brief = collectProjectBriefObject();
    const promptText = buildGeminiEngineeringPrompt(brief);
    if (geminiPromptPreview) geminiPromptPreview.textContent = promptText;
    if (hiddenGeminiPrompt) hiddenGeminiPrompt.value = promptText;
  }

  intakeForm.querySelectorAll('input, select, textarea').forEach((field) => {
    field.addEventListener('input', refreshGeminiPrompt);
    field.addEventListener('change', refreshGeminiPrompt);
  });

  evaluateLinkedInFailSafe();
  updatePalettePreview();
  refreshGeminiPrompt();

  intakeForm.addEventListener('submit', () => {
    const failSafeState = evaluateLinkedInFailSafe();
    refreshGeminiPrompt();
    const clientNameVal = document.getElementById('clientName').value.trim() || 'New Client';
    const pkgVal = packageSelect.value;
    const fastTrackTag = linkedinToggle.checked
      ? (failSafeState.needsManualCheck ? ' [LinkedIn Fast-Track — MANUAL LINKEDIN CHECK NEEDED]' : ' [LinkedIn Fast-Track]')
      : '';
    formSubject.value = `[CJD Web Studio] ${pkgVal}${fastTrackTag} — ${clientNameVal}`;
  });

  downloadJsonBtn.addEventListener('click', () => {
    const briefData = collectProjectBriefObject();
    briefData.compiledGeminiBuildPrompt = buildGeminiEngineeringPrompt(briefData);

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