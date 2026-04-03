// Project Details Data
const projectData = {
    1: {
        title: 'UI Redesign',
        description: 'Modernized a legacy dashboard interface by improving visual hierarchy, users can now complete tasks 40% faster. Implemented a new design system with accessible components and responsive layouts.',
        details: 'Technologies: Figma, React, TailwindCSS | Duration: 3 months | Team: 4 designers'
    },
    2: {
        title: 'Mobile Prototype',
        description: 'Created an interactive mobile-first prototype for a social commerce platform with clear information architecture. The prototype validated UX decisions and guided development for enhanced user engagement.',
        details: 'Technologies: Figma, Protopie | Duration: 6 weeks | Team: 2 designers'
    },
    3: {
        title: 'Brand Landing Page',
        description: 'Designed and developed a high-converting landing page that increased sign-ups by 35%. Strong visual storytelling combined with persuasive copy and optimized calls-to-action.',
        details: 'Technologies: HTML, CSS, JavaScript | Duration: 4 weeks | Team: 1 designer + 1 developer'
    }
};

// Modal functionality
const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');
const closeButtons = document.querySelectorAll('.modal-close, .btn-modal-close');
let lastTriggerButton = null;

const openModal = () => {
    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('modal-open');
    document.body.style.overflow = 'hidden';
};

const closeModal = () => {
    modal.setAttribute('aria-hidden', 'true');
    modal.classList.remove('modal-open');
    document.body.style.overflow = 'auto';

    if (lastTriggerButton) {
        lastTriggerButton.focus();
    }
};

document.querySelectorAll('.btn-view-details').forEach(button => {
    button.addEventListener('click', () => {
        const projectId = button.getAttribute('data-project-id');
        const project = projectData[projectId];

        if (project) {
            lastTriggerButton = button;
            document.getElementById('modalTitle').textContent = project.title;
            modalBody.innerHTML = `
                <p><strong>Overview:</strong></p>
                <p>${project.description}</p>
                <p><strong>Project Info:</strong></p>
                <p>${project.details}</p>
            `;
            openModal();
        }
    });
});

closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        closeModal();
    });
});

// Fallback close handling in case close buttons are re-rendered
modal.addEventListener('click', (e) => {
    if (e.target.closest('.modal-close, .btn-modal-close')) {
        closeModal();
        return;
    }

    // Close modal on outside click
    if (e.target === modal) {
        closeModal();
    }
});

// Keyboard support for modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
        closeModal();
    }
});

// Tooltip initialization
const tooltipLinks = document.querySelectorAll('.nav-link');
tooltipLinks.forEach(link => {
    link.setAttribute('role', 'tooltip');
    link.classList.add('has-tooltip');
});