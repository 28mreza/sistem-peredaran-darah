// ==========================================
// HEART 3D MODULE - Interactive 3D Heart Model
// ==========================================

const Heart3DModule = (function() {
    let scene, camera, renderer, heart, controls;
    let isInitialized = false;
    let animationId = null;
    let autoRotate = true;
    let mixer = null; // For animations if the GLB has them
    let markers = []; // Array to store 3D markers
    let markerGroup = null; // Group for all markers
    let selectedMarker = null; // Currently selected marker

    // Audio elements
    let heartbeatAudio = null;
    let partAudio = null;
    let isMuted = false;

    // Audio file mapping for each heart part
    const partAudioFiles = {
        'atrium-kanan': 'assets/sound/atrium_kanan.mp3',
        'atrium-kiri': 'assets/sound/atrium_kiri.mp3',
        'ventrikel-kanan': 'assets/sound/ventrikel_kanan.mp3',
        'ventrikel-kiri': 'assets/sound/ventrikel_kiri.mp3',
        'aorta': 'assets/sound/aorta.mp3',
        'vena-kava': 'assets/sound/vena_kava.mp3',
        'arteri-pulmonalis': 'assets/sound/arteri_pulmonalis.mp3',
        'vena-pulmonalis': 'assets/sound/vena_pulmonalis.mp3'
    };

    // Marker positions (relative to heart center - adjust these based on your model)
    const markerPositions = {
        'atrium-kanan': { x: 0.8, y: 0.6, z: 0.3 },
        'atrium-kiri': { x: -0.8, y: 0.6, z: 0.3 },
        'ventrikel-kanan': { x: 0.6, y: -0.3, z: 0.4 },
        'ventrikel-kiri': { x: -0.6, y: -0.3, z: 0.4 },
        'aorta': { x: 0.0, y: 1.2, z: 0.2 },
        'vena-kava': { x: 0.9, y: 1.0, z: -0.2 },
        'arteri-pulmonalis': { x: 0.3, y: 0.9, z: 0.5 },
        'vena-pulmonalis': { x: -0.9, y: 0.8, z: -0.2 }
    };

    // Heart parts information
    const heartPartsInfo = {
        'atrium-kanan': {
            title: 'Atrium Kanan',
            description: 'Atrium kanan adalah ruang jantung bagian atas sebelah kanan. Fungsinya menerima darah kotor (rendah oksigen) dari seluruh tubuh melalui vena kava superior dan inferior. Darah kemudian dialirkan ke ventrikel kanan.',
            color: 0x8B0000
        },
        'atrium-kiri': {
            title: 'Atrium Kiri',
            description: 'Atrium kiri adalah ruang jantung bagian atas sebelah kiri. Fungsinya menerima darah bersih (kaya oksigen) dari paru-paru melalui vena pulmonalis. Darah kemudian dialirkan ke ventrikel kiri.',
            color: 0xDC143C
        },
        'ventrikel-kanan': {
            title: 'Ventrikel Kanan',
            description: 'Ventrikel kanan adalah ruang jantung bagian bawah sebelah kanan. Fungsinya memompa darah kotor ke paru-paru melalui arteri pulmonalis untuk mendapatkan oksigen.',
            color: 0x800000
        },
        'ventrikel-kiri': {
            title: 'Ventrikel Kiri',
            description: 'Ventrikel kiri adalah ruang jantung bagian bawah sebelah kiri dengan dinding paling tebal. Fungsinya memompa darah bersih ke seluruh tubuh melalui aorta.',
            color: 0xFF0000
        },
        'aorta': {
            title: 'Aorta',
            description: 'Aorta adalah arteri terbesar dalam tubuh. Fungsinya membawa darah bersih dari ventrikel kiri ke seluruh tubuh. Aorta memiliki cabang-cabang yang menyuplai darah ke berbagai organ.',
            color: 0xFF4500
        },
        'vena-kava': {
            title: 'Vena Kava',
            description: 'Vena kava adalah pembuluh vena terbesar yang membawa darah kotor dari seluruh tubuh ke atrium kanan. Terdiri dari vena kava superior (dari bagian atas tubuh) dan inferior (dari bagian bawah tubuh).',
            color: 0x4169E1
        },
        'arteri-pulmonalis': {
            title: 'Arteri Pulmonalis',
            description: 'Arteri pulmonalis adalah satu-satunya arteri yang membawa darah kotor. Fungsinya membawa darah dari ventrikel kanan ke paru-paru untuk pertukaran gas.',
            color: 0x6495ED
        },
        'vena-pulmonalis': {
            title: 'Vena Pulmonalis',
            description: 'Vena pulmonalis adalah satu-satunya vena yang membawa darah bersih. Fungsinya membawa darah kaya oksigen dari paru-paru ke atrium kiri jantung.',
            color: 0xFF6347
        }
    };

    // Initialize 3D scene
    function init() {
        const container = document.getElementById('canvas3d');
        if (!container || isInitialized) return;

        // Scene setup
        scene = new THREE.Scene();
        scene.background = new THREE.Color(0x1a1a2e);

        // Camera setup
        const width = container.clientWidth;
        const height = container.clientHeight;
        camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
        camera.position.z = 5;

        // Renderer setup
        renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(window.devicePixelRatio);
        container.appendChild(renderer.domElement);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
        scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        directionalLight.position.set(5, 5, 5);
        scene.add(directionalLight);

        const directionalLight2 = new THREE.DirectionalLight(0xffffff, 0.5);
        directionalLight2.position.set(-5, -5, 5);
        scene.add(directionalLight2);

        const pointLight = new THREE.PointLight(0xff0000, 0.5);
        pointLight.position.set(-5, -5, 5);
        scene.add(pointLight);

        // Setup OrbitControls
        controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.enableZoom = true;
        controls.enablePan = false;
        controls.minDistance = 2;
        controls.maxDistance = 15;
        controls.autoRotate = true;
        controls.autoRotateSpeed = 1.0;

        // Create marker group
        markerGroup = new THREE.Group();
        markerGroup.name = 'markerGroup';
        scene.add(markerGroup);

        // Load 3D heart model from GLB
        loadHeartModel();

        // Add touch/click controls
        setupControls();

        // Setup part buttons
        setupPartButtons();

        // Setup circulation cards
        setupCirculationCards();

        // Initialize audio
        initAudio();

        // Handle resize
        window.addEventListener('resize', onWindowResize);

        isInitialized = true;
        animate();
    }

    // Load 3D heart model from GLB file
    function loadHeartModel() {
        const loader = new THREE.GLTFLoader();
        
        // Show loading indicator
        const container = document.getElementById('canvas3d');
        const loadingDiv = document.createElement('div');
        loadingDiv.id = 'model-loading';
        loadingDiv.innerHTML = `
            <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); 
                        color: white; text-align: center; font-family: Poppins, sans-serif;">
                <div style="font-size: 40px; animation: pulse 1s infinite;">❤️</div>
                <p>Memuat model 3D...</p>
            </div>
        `;
        container.appendChild(loadingDiv);

        loader.load(
            'assets/jantung.glb',
            function(gltf) {
                heart = gltf.scene;
                
                // Center and scale the model
                const box = new THREE.Box3().setFromObject(heart);
                const center = box.getCenter(new THREE.Vector3());
                const size = box.getSize(new THREE.Vector3());
                
                // Center the model
                heart.position.sub(center);
                
                // Scale to fit view (adjust as needed)
                const maxDim = Math.max(size.x, size.y, size.z);
                const scale = 3 / maxDim;
                heart.scale.multiplyScalar(scale);
                
                // Add the model to scene
                scene.add(heart);
                
                // Create interactive markers on the heart
                createMarkers();
                
                // Setup animations if available
                if (gltf.animations && gltf.animations.length > 0) {
                    mixer = new THREE.AnimationMixer(heart);
                    gltf.animations.forEach((clip) => {
                        mixer.clipAction(clip).play();
                    });
                }
                
                // Remove loading indicator
                const loading = document.getElementById('model-loading');
                if (loading) loading.remove();
                
                console.log('✅ Model jantung.glb berhasil dimuat!');
            },
            function(xhr) {
                // Progress callback
                const percent = (xhr.loaded / xhr.total * 100).toFixed(0);
                console.log(`Loading: ${percent}%`);
            },
            function(error) {
                console.error('❌ Error loading model:', error);
                
                // Remove loading indicator and show error
                const loading = document.getElementById('model-loading');
                if (loading) {
                    loading.innerHTML = `
                        <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); 
                                    color: white; text-align: center; font-family: Poppins, sans-serif;">
                            <div style="font-size: 40px;">⚠️</div>
                            <p>Gagal memuat model 3D</p>
                            <p style="font-size: 12px; opacity: 0.7;">Pastikan file jantung.glb ada di folder assets/</p>
                        </div>
                    `;
                }
                
                // Fallback: create simple heart
                createFallbackHeart();
            }
        );
    }
    
    // Fallback heart if GLB fails to load
    function createFallbackHeart() {
        heart = new THREE.Group();
        
        const heartShape = new THREE.Shape();
        const x = 0, y = 0;
        heartShape.moveTo(x, y);
        heartShape.bezierCurveTo(x, y - 0.5, x - 1, y - 1.5, x - 1.5, y - 1.5);
        heartShape.bezierCurveTo(x - 2.5, y - 1.5, x - 2.5, y, x - 2.5, y);
        heartShape.bezierCurveTo(x - 2.5, y + 1, x - 1.5, y + 1.8, x, y + 3);
        heartShape.bezierCurveTo(x + 1.5, y + 1.8, x + 2.5, y + 1, x + 2.5, y);
        heartShape.bezierCurveTo(x + 2.5, y, x + 2.5, y - 1.5, x + 1.5, y - 1.5);
        heartShape.bezierCurveTo(x + 1, y - 1.5, x, y - 0.5, x, y);

        const extrudeSettings = { depth: 1.5, bevelEnabled: true, bevelSegments: 10, steps: 2, bevelSize: 0.3, bevelThickness: 0.3 };
        const heartGeometry = new THREE.ExtrudeGeometry(heartShape, extrudeSettings);
        const heartMaterial = new THREE.MeshPhongMaterial({ color: 0xdc143c, shininess: 100 });
        const heartMesh = new THREE.Mesh(heartGeometry, heartMaterial);
        heartMesh.rotation.x = Math.PI;
        heartMesh.position.set(0, 0, -0.75);
        heart.add(heartMesh);
        
        scene.add(heart);
    }

    // Create interactive 3D markers on the heart
    function createMarkers() {
        // Clear existing markers
        markers.forEach(marker => {
            if (marker.parent) marker.parent.remove(marker);
        });
        markers = [];

        Object.keys(markerPositions).forEach(partName => {
            const pos = markerPositions[partName];
            const info = heartPartsInfo[partName];
            
            // Create marker group for each point
            const markerMesh = createMarkerMesh(partName, info.color);
            markerMesh.position.set(pos.x, pos.y, pos.z);
            markerMesh.userData = { partName: partName, info: info };
            
            markerGroup.add(markerMesh);
            markers.push(markerMesh);
        });

        // Create labels container in HTML
        createMarkerLabels();
    }

    // Initialize audio system
    function initAudio() {
        // Create heartbeat audio
        heartbeatAudio = new Audio('assets/sound/heartbeat.mp3');
        heartbeatAudio.loop = true;
        heartbeatAudio.volume = 0.3;

        // Create audio control button
        createAudioControl();

        // Try to play heartbeat (may require user interaction)
        playHeartbeat();
    }

    // Create audio control button in the canvas
    function createAudioControl() {
        const container = document.getElementById('canvas3d');
        const controlsDiv = container.querySelector('.canvas-controls');
        
        if (controlsDiv && !document.getElementById('toggleAudioBtn')) {
            const audioBtn = document.createElement('button');
            audioBtn.id = 'toggleAudioBtn';
            audioBtn.className = 'canvas-ctrl-btn active';
            audioBtn.title = 'Aktifkan/Matikan Suara';
            audioBtn.innerHTML = '<i class="fas fa-volume-up"></i><span>Suara</span>';
            
            audioBtn.addEventListener('click', () => {
                toggleMute();
                const icon = audioBtn.querySelector('i');
                if (isMuted) {
                    icon.className = 'fas fa-volume-mute';
                    audioBtn.classList.remove('active');
                } else {
                    icon.className = 'fas fa-volume-up';
                    audioBtn.classList.add('active');
                    playHeartbeat();
                }
            });
            
            controlsDiv.appendChild(audioBtn);
        }
    }

    // Play heartbeat sound
    function playHeartbeat() {
        if (heartbeatAudio && !isMuted) {
            // Use a promise to handle autoplay restrictions
            const playPromise = heartbeatAudio.play();
            
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.log('Autoplay prevented, waiting for user interaction');
                    // Add one-time click listener to start audio
                    const startAudio = () => {
                        if (!isMuted) {
                            heartbeatAudio.play();
                        }
                        document.removeEventListener('click', startAudio);
                        document.removeEventListener('touchstart', startAudio);
                    };
                    document.addEventListener('click', startAudio);
                    document.addEventListener('touchstart', startAudio);
                });
            }
        }
    }

    // Stop heartbeat sound
    function stopHeartbeat() {
        if (heartbeatAudio) {
            heartbeatAudio.pause();
            heartbeatAudio.currentTime = 0;
        }
    }

    // Stop all audio (heartbeat and part audio)
    function stopAllAudio() {
        // Stop heartbeat
        if (heartbeatAudio) {
            heartbeatAudio.pause();
            heartbeatAudio.currentTime = 0;
        }
        // Stop part audio
        if (partAudio) {
            partAudio.pause();
            partAudio.currentTime = 0;
        }
    }

    // Play part audio (explanation)
    function playPartAudio(partName) {
        if (isMuted) return;
        
        const audioFile = partAudioFiles[partName];
        if (!audioFile) return;

        // Stop current part audio if playing
        if (partAudio) {
            partAudio.pause();
            partAudio.currentTime = 0;
        }

        // Lower heartbeat volume while part audio plays
        if (heartbeatAudio) {
            heartbeatAudio.volume = 0.1;
        }

        // Create and play new part audio
        partAudio = new Audio(audioFile);
        partAudio.volume = 0.8;
        
        partAudio.addEventListener('ended', () => {
            // Restore heartbeat volume when part audio ends
            if (heartbeatAudio) {
                heartbeatAudio.volume = 0.3;
            }
        });

        partAudio.play().catch(error => {
            console.log('Could not play part audio:', error);
            // Restore heartbeat volume on error
            if (heartbeatAudio) {
                heartbeatAudio.volume = 0.3;
            }
        });
    }

    // Stop part audio
    function stopPartAudio() {
        if (partAudio) {
            partAudio.pause();
            partAudio.currentTime = 0;
        }
        // Restore heartbeat volume
        if (heartbeatAudio) {
            heartbeatAudio.volume = 0.3;
        }
    }

    // Toggle mute
    function toggleMute() {
        isMuted = !isMuted;
        
        if (isMuted) {
            stopHeartbeat();
            stopPartAudio();
        } else {
            playHeartbeat();
        }
    }

    // Create a single marker mesh (pulsing dot with ring)
    function createMarkerMesh(partName, color) {
        const group = new THREE.Group();
        group.name = `marker-${partName}`;

        // Inner dot (solid sphere)
        const dotGeometry = new THREE.SphereGeometry(0.08, 16, 16);
        const dotMaterial = new THREE.MeshBasicMaterial({ 
            color: 0xffffff,
            transparent: true,
            opacity: 0.95
        });
        const dot = new THREE.Mesh(dotGeometry, dotMaterial);
        dot.name = 'dot';
        group.add(dot);

        // Outer ring (torus for better visibility)
        const ringGeometry = new THREE.TorusGeometry(0.12, 0.02, 8, 24);
        const ringMaterial = new THREE.MeshBasicMaterial({ 
            color: color,
            transparent: true,
            opacity: 0.8
        });
        const ring = new THREE.Mesh(ringGeometry, ringMaterial);
        ring.name = 'ring';
        ring.rotation.x = Math.PI / 2;
        group.add(ring);

        // Pulse ring (animated outer ring)
        const pulseGeometry = new THREE.RingGeometry(0.15, 0.2, 24);
        const pulseMaterial = new THREE.MeshBasicMaterial({ 
            color: color,
            transparent: true,
            opacity: 0.6,
            side: THREE.DoubleSide
        });
        const pulse = new THREE.Mesh(pulseGeometry, pulseMaterial);
        pulse.name = 'pulse';
        group.add(pulse);

        // Make marker always face camera (billboard effect will be done in animate)
        group.userData.initialScale = 1;

        return group;
    }

    // Create HTML labels for markers
    function createMarkerLabels() {
        // Remove existing label container
        let labelContainer = document.getElementById('marker-labels');
        if (labelContainer) labelContainer.remove();

        // Create new container
        labelContainer = document.createElement('div');
        labelContainer.id = 'marker-labels';
        labelContainer.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            overflow: hidden;
        `;

        const container = document.getElementById('canvas3d');
        container.appendChild(labelContainer);
    }

    // Update marker labels position (called in animate)
    function updateMarkerLabels() {
        if (!markers.length || !camera || !renderer) return;

        const container = document.getElementById('canvas3d');
        const labelContainer = document.getElementById('marker-labels');
        if (!container || !labelContainer) return;

        markers.forEach(marker => {
            const partName = marker.userData.partName;
            let label = document.getElementById(`label-${partName}`);

            // Get screen position of marker
            const vector = new THREE.Vector3();
            marker.getWorldPosition(vector);
            vector.project(camera);

            const x = (vector.x * 0.5 + 0.5) * container.clientWidth;
            const y = (-vector.y * 0.5 + 0.5) * container.clientHeight;

            // Check if marker is in front of camera
            const isVisible = vector.z < 1;

            if (!label) {
                // Create label if doesn't exist
                label = document.createElement('div');
                label.id = `label-${partName}`;
                label.className = 'marker-label';
                label.innerHTML = heartPartsInfo[partName].title;
                label.style.cssText = `
                    position: absolute;
                    background: rgba(0, 0, 0, 0.8);
                    color: white;
                    padding: 4px 10px;
                    border-radius: 15px;
                    font-size: 11px;
                    font-family: 'Poppins', sans-serif;
                    white-space: nowrap;
                    transform: translate(-50%, -150%);
                    pointer-events: auto;
                    cursor: pointer;
                    border: 2px solid ${marker.userData.info.color ? '#' + marker.userData.info.color.toString(16).padStart(6, '0') : '#ff0000'};
                    transition: all 0.3s ease;
                    opacity: 0;
                    z-index: 10;
                `;
                label.onclick = () => {
                    showPartInfo(partName);
                    highlightPart(partName);
                    highlightMarker(partName);
                    updatePartButtons(partName);
                };
                labelContainer.appendChild(label);

                // Fade in
                setTimeout(() => {
                    label.style.opacity = isVisible ? '1' : '0';
                }, 100);
            }

            // Update position and visibility
            label.style.left = `${x}px`;
            label.style.top = `${y}px`;
            label.style.opacity = isVisible ? '1' : '0';

            // Highlight selected marker's label
            if (selectedMarker === partName) {
                label.style.background = 'rgba(220, 20, 60, 0.9)';
                label.style.transform = 'translate(-50%, -150%) scale(1.1)';
            } else {
                label.style.background = 'rgba(0, 0, 0, 0.8)';
                label.style.transform = 'translate(-50%, -150%) scale(1)';
            }
        });
    }

    // Highlight a specific marker
    function highlightMarker(partName) {
        selectedMarker = partName;

        markers.forEach(marker => {
            const isSelected = marker.userData.partName === partName;
            const dot = marker.getObjectByName('dot');
            const ring = marker.getObjectByName('ring');

            if (dot) {
                dot.material.color.setHex(isSelected ? 0xffff00 : 0xffffff);
                dot.scale.setScalar(isSelected ? 1.5 : 1);
            }
            if (ring) {
                ring.scale.setScalar(isSelected ? 1.5 : 1);
            }
        });
    }

    // Update part buttons active state
    function updatePartButtons(partName) {
        const buttons = document.querySelectorAll('.part-btn');
        buttons.forEach(b => {
            b.classList.toggle('active', b.dataset.part === partName);
        });
    }

    // Create blood flow particles around the heart
    function createBloodParticles() {
        if (!heart) return;
        
        const particleCount = 50;
        const particles = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 4;
            positions[i + 1] = (Math.random() - 0.5) * 4;
            positions[i + 2] = (Math.random() - 0.5) * 2;
        }

        particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const particleMaterial = new THREE.PointsMaterial({
            color: 0xff0000,
            size: 0.08,
            transparent: true,
            opacity: 0.8
        });

        const particleSystem = new THREE.Points(particles, particleMaterial);
        particleSystem.name = 'bloodParticles';
        scene.add(particleSystem);
    }

    // Setup touch/mouse controls (OrbitControls handles rotation/zoom)
    function setupControls() {
        const container = document.getElementById('canvas3d');

        // Stop auto-rotate on interaction
        container.addEventListener('mousedown', () => {
            if (controls) controls.autoRotate = false;
        });

        container.addEventListener('touchstart', () => {
            if (controls) controls.autoRotate = false;
        }, { passive: true });

        // Click/touch on heart parts
        container.addEventListener('click', onHeartClick);
        container.addEventListener('touchend', onHeartTouch);

        // Double click to reset view
        container.addEventListener('dblclick', () => {
            if (controls) {
                controls.reset();
                controls.autoRotate = true;
            }
        });
    }

    // Handle click on heart parts
    function onHeartClick(event) {
        const container = document.getElementById('canvas3d');
        const rect = container.getBoundingClientRect();
        
        const mouse = new THREE.Vector2(
            ((event.clientX - rect.left) / container.clientWidth) * 2 - 1,
            -((event.clientY - rect.top) / container.clientHeight) * 2 + 1
        );

        checkIntersection(mouse);
    }

    // Handle touch on heart parts
    function onHeartTouch(event) {
        if (event.changedTouches.length === 0) return;
        
        const container = document.getElementById('canvas3d');
        const rect = container.getBoundingClientRect();
        const touch = event.changedTouches[0];
        
        const mouse = new THREE.Vector2(
            ((touch.clientX - rect.left) / container.clientWidth) * 2 - 1,
            -((touch.clientY - rect.top) / container.clientHeight) * 2 + 1
        );

        checkIntersection(mouse);
    }

    // Check ray intersection
    function checkIntersection(mouse) {
        const raycaster = new THREE.Raycaster();
        raycaster.setFromCamera(mouse, camera);

        // First check markers (higher priority)
        if (markerGroup && markerGroup.children.length > 0) {
            const markerIntersects = raycaster.intersectObjects(markerGroup.children, true);
            if (markerIntersects.length > 0) {
                // Find the parent marker group
                let obj = markerIntersects[0].object;
                while (obj.parent && !obj.name.startsWith('marker-')) {
                    obj = obj.parent;
                }
                if (obj.userData && obj.userData.partName) {
                    const partName = obj.userData.partName;
                    showPartInfo(partName);
                    highlightPart(partName);
                    highlightMarker(partName);
                    updatePartButtons(partName);
                    return;
                }
            }
        }

        // Then check heart model
        if (heart) {
            const intersects = raycaster.intersectObjects(heart.children, true);

            if (intersects.length > 0) {
                const clickedObject = intersects[0].object;
                if (clickedObject.name && heartPartsInfo[clickedObject.name]) {
                    showPartInfo(clickedObject.name);
                    highlightPart(clickedObject.name);
                    highlightMarker(clickedObject.name);
                    updatePartButtons(clickedObject.name);
                }
            }
        }
    }

    // Setup part buttons
    function setupPartButtons() {
        const buttons = document.querySelectorAll('.part-btn');
        buttons.forEach(button => {
            button.addEventListener('click', () => {
                const part = button.dataset.part;
                showPartInfo(part);
                highlightPart(part);
                highlightMarker(part);
                
                // Update active state
                buttons.forEach(b => b.classList.remove('active'));
                button.classList.add('active');

                // Focus camera on the marker
                focusOnPart(part);
            });
        });
    }

    // Focus camera on a specific part
    function focusOnPart(partName) {
        const pos = markerPositions[partName];
        if (!pos || !controls) return;

        // Smoothly move camera to look at the part
        // This creates a subtle focus effect
        if (controls) {
            controls.autoRotate = false;
        }
    }

    // Setup circulation cards
    function setupCirculationCards() {
        const peredaranBesar = document.getElementById('peredaran-besar');
        const peredaranKecil = document.getElementById('peredaran-kecil');

        if (peredaranBesar) {
            peredaranBesar.addEventListener('click', () => {
                showCirculationInfo('besar');
                peredaranBesar.classList.add('active');
                if (peredaranKecil) peredaranKecil.classList.remove('active');
            });
        }

        if (peredaranKecil) {
            peredaranKecil.addEventListener('click', () => {
                showCirculationInfo('kecil');
                peredaranKecil.classList.add('active');
                if (peredaranBesar) peredaranBesar.classList.remove('active');
            });
        }
    }

    // Show part information
    function showPartInfo(partName) {
        const info = heartPartsInfo[partName];
        if (!info) return;

        const titleEl = document.getElementById('partTitle');
        const descEl = document.getElementById('partDescription');

        if (titleEl) titleEl.textContent = info.title;
        if (descEl) descEl.textContent = info.description;

        // Play audio for this part
        playPartAudio(partName);
    }

    // Highlight heart part
    function highlightPart(partName) {
        if (!heart) return;

        heart.children.forEach(child => {
            if (child.material && child.material.emissive) {
                child.material.emissive.setHex(0x000000);
            }
        });

        const part = heart.children.find(child => child.name === partName);
        if (part && part.material) {
            part.material.emissive = new THREE.Color(0xffff00);
            part.material.emissiveIntensity = 0.3;
        }
    }

    // Show circulation info
    function showCirculationInfo(type) {
        const titleEl = document.getElementById('partTitle');
        const descEl = document.getElementById('partDescription');

        if (type === 'besar') {
            if (titleEl) titleEl.textContent = 'Peredaran Darah Besar (Sistemik)';
            if (descEl) descEl.textContent = 'Peredaran darah besar dimulai dari ventrikel kiri → aorta → arteri → kapiler seluruh tubuh (pertukaran O₂ dan CO₂) → vena → vena kava → atrium kanan. Membawa darah bersih ke seluruh tubuh dan mengembalikan darah kotor ke jantung.';
        } else {
            if (titleEl) titleEl.textContent = 'Peredaran Darah Kecil (Pulmonal)';
            if (descEl) descEl.textContent = 'Peredaran darah kecil dimulai dari ventrikel kanan → arteri pulmonalis → paru-paru (pertukaran CO₂ dan O₂) → vena pulmonalis → atrium kiri. Membawa darah kotor ke paru-paru untuk mendapatkan oksigen.';
        }
    }

    // Handle window resize
    function onWindowResize() {
        const container = document.getElementById('canvas3d');
        if (!container || !camera || !renderer) return;

        const width = container.clientWidth;
        const height = container.clientHeight;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    }

    // Animation loop
    function animate() {
        animationId = requestAnimationFrame(animate);

        // Update controls
        if (controls) {
            controls.update();
        }

        // Update animation mixer (for GLB animations)
        if (mixer) {
            mixer.update(0.016); // ~60fps
        }

        if (heart) {
            // Heartbeat animation (subtle pulse)
            const scale = 1 + Math.sin(Date.now() * 0.003) * 0.015;
            heart.scale.set(scale, scale, scale);
        }

        // Animate markers (pulse effect and billboard)
        if (markers.length > 0) {
            const time = Date.now() * 0.003;
            markers.forEach(marker => {
                // Pulse animation for the outer ring
                const pulse = marker.getObjectByName('pulse');
                if (pulse) {
                    const pulseScale = 1 + Math.sin(time * 2) * 0.3;
                    pulse.scale.set(pulseScale, pulseScale, 1);
                    pulse.material.opacity = 0.6 - Math.sin(time * 2) * 0.3;
                }

                // Make markers face camera (billboard effect)
                marker.quaternion.copy(camera.quaternion);
            });

            // Update HTML labels positions
            updateMarkerLabels();
        }

        // Animate blood particles
        const particles = scene.children.find(c => c.name === 'bloodParticles');
        if (particles && particles.geometry) {
            const positions = particles.geometry.attributes.position.array;
            for (let i = 0; i < positions.length; i += 3) {
                positions[i + 1] += 0.02;
                if (positions[i + 1] > 2) {
                    positions[i + 1] = -2;
                }
            }
            particles.geometry.attributes.position.needsUpdate = true;
        }

        renderer.render(scene, camera);
    }

    // Cleanup
    function destroy() {
        if (animationId) {
            cancelAnimationFrame(animationId);
        }
        
        const container = document.getElementById('canvas3d');
        if (container && renderer) {
            container.removeChild(renderer.domElement);
        }

        // Remove marker labels
        const labelContainer = document.getElementById('marker-labels');
        if (labelContainer) labelContainer.remove();

        // Stop all audio
        stopHeartbeat();
        stopPartAudio();

        window.removeEventListener('resize', onWindowResize);
        isInitialized = false;
    }

    // Toggle markers visibility
    function toggleMarkers(visible) {
        if (markerGroup) {
            markerGroup.visible = visible;
        }
        const labelContainer = document.getElementById('marker-labels');
        if (labelContainer) {
            labelContainer.style.display = visible ? 'block' : 'none';
        }
    }

    // Public API
    return {
        init: init,
        destroy: destroy,
        showPartInfo: showPartInfo,
        highlightPart: highlightPart,
        highlightMarker: highlightMarker,
        toggleMarkers: toggleMarkers,
        toggleMute: toggleMute,
        playHeartbeat: playHeartbeat,
        stopHeartbeat: stopHeartbeat,
        stopAllAudio: stopAllAudio,
        resetView: () => {
            if (controls) {
                controls.reset();
                controls.autoRotate = true;
            }
            selectedMarker = null;
            highlightMarker(null);
            updatePartButtons(null);
            stopPartAudio();
        }
    };
})();

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Initialize when 3D section becomes visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                Heart3DModule.init();
                observer.disconnect();
            }
        });
    });

    const media3dSection = document.getElementById('media3d');
    if (media3dSection) {
        observer.observe(media3dSection);
    }
});
