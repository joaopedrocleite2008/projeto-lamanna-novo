// Sidebar component reutilizável
function createSidebar(currentPage = '') {
    return `
        <aside class="w-64 bg-gray-900 text-gray-300 flex flex-col p-4 z-20 fixed top-0 left-0 h-full">
            <div class="flex items-center mb-6">
                <div class="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-white font-bold mr-3">A</div>
                <h1 class="text-xl font-bold text-white">AllInOne</h1>
            </div>

            <div class="flex items-center justify-between p-2 rounded-lg bg-gray-800 mb-4">
                <div class="flex items-center">
                    <div class="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center font-bold text-white mr-3">U</div>
                    <span class="text-sm font-semibold">UXMaestroXR...</span>
                </div>
                <svg class="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
            </div>

            <div class="flex items-center justify-between mb-6 px-2">
                <div class="flex items-center">
                    <svg class="w-4 h-4 text-yellow-400 mr-2" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zM6.33 4.962c.31-.389.78-.65 1.29-.757C8.474 4.04 9.22 4 10 4c.78 0 1.526.04 2.38.205.51.107.98.368 1.29.757.24.303.413.66.505 1.05C14.59 7.03 14.75 8.11 14.75 10c0 1.89-.16 2.97-.575 3.988-.092.39-.265.747-.505 1.05-.31.389-.78.65-1.29.757C11.526 15.96 10.78 16 10 16c-.78 0-1.526-.04-2.38-.205-.51-.107-.98-.368-1.29-.757a2.923 2.923 0 01-.505-1.05C5.41 12.97 5.25 11.89 5.25 10c0-1.89.16-2.97.575-3.988.092-.39.265-.747.505-1.05zM10 6.25a3.75 3.75 0 100 7.5 3.75 3.75 0 000-7.5z"/><path d="M10 8.75a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5z"/></svg>
                    <span class="font-bold text-white">150</span>
                </div>
                <button class="px-4 py-1.5 text-sm font-semibold text-black bg-white rounded-lg hover:bg-gray-200 transition-colors">Upgrade</button>
            </div>

            <nav class="flex-grow overflow-y-auto space-y-1">
                <a href="home.html" class="flex items-center space-x-3 px-3 py-2 text-gray-300 hover:bg-gray-800 rounded-md transition-colors ${currentPage === 'home' ? 'bg-gray-800 text-white' : ''}">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                    <span>Home</span>
                </a>
                <a href="library.html" class="flex items-center space-x-3 px-3 py-2 text-gray-300 hover:bg-gray-800 rounded-md transition-colors ${currentPage === 'library' ? 'bg-gray-800 text-white' : ''}">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
                    <span>Library</span>
                </a>
                
                <h3 class="text-xs text-gray-500 font-semibold uppercase mt-6 mb-2 px-3">AI Tools</h3>
                <a href="image.html" class="flex items-center space-x-3 px-3 py-2 text-gray-300 hover:bg-gray-800 rounded-md transition-colors ${currentPage === 'image' ? 'bg-gray-800 text-white' : ''}">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    <span>Image</span>
                </a>
                <a href="video.html" class="flex items-center space-x-3 px-3 py-2 text-gray-300 hover:bg-gray-800 rounded-md transition-colors ${currentPage === 'video' ? 'bg-gray-800 text-white' : ''}">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                    <span>Video</span>
                </a>
                <a href="realtime.html" class="flex items-center space-x-3 px-3 py-2 text-gray-300 hover:bg-gray-800 rounded-md transition-colors ${currentPage === 'realtime' ? 'bg-gray-800 text-white' : ''}">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z"></path></svg>
                    <span>Realtime Canvas</span>
                </a>
                <a href="realtimegeneration.html" class="flex items-center space-x-3 px-3 py-2 text-gray-300 hover:bg-gray-800 rounded-md transition-colors ${currentPage === 'realtimegeneration' ? 'bg-gray-800 text-white' : ''}">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"></path></svg>
                    <span>Realtime Generation</span>
                </a>
                <a href="canvas.html" class="flex items-center space-x-3 px-3 py-2 text-gray-300 hover:bg-gray-800 rounded-md transition-colors ${currentPage === 'canvas' ? 'bg-gray-800 text-white' : ''}">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125"></path></svg>
                    <span>Canvas Editor</span>
                </a>
                <a href="uni.html" class="flex items-center space-x-3 px-3 py-2 text-gray-300 hover:bg-gray-800 rounded-md transition-colors ${currentPage === 'uni' ? 'bg-gray-800 text-white' : ''}">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75v4.5m0-4.5h-4.5m4.5 0L15 9m5.25 11.25v-4.5m0 4.5h-4.5m4.5 0L15 15"></path></svg>
                    <span>Universal Upscaler</span>
                </a>

                <h3 class="text-xs text-gray-500 font-semibold uppercase mt-6 mb-2 px-3">Advanced</h3>
                <a href="modelstraining.html" class="flex items-center space-x-3 px-3 py-2 text-gray-300 hover:bg-gray-800 rounded-md transition-colors ${currentPage === 'modelstraining' ? 'bg-gray-800 text-white' : ''}">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75"></path></svg>
                    <span>Models & Training</span>
                </a>
                <a href="texturegeneration.html" class="flex items-center justify-between px-3 py-2 text-gray-300 hover:bg-gray-800 rounded-md transition-colors ${currentPage === 'texturegeneration' ? 'bg-gray-800 text-white' : ''}">
                    <div class="flex items-center space-x-3">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
                        <span>Texture Generation</span>
                    </div>
                    <span class="text-xs bg-white text-black px-2 py-0.5 rounded-md">Alpha</span>
                </a>

                <div class="pt-4 space-y-1">
                    <a href="what.html" class="flex items-center space-x-3 px-3 py-2 text-gray-300 hover:bg-gray-800 rounded-md transition-colors ${currentPage === 'what' ? 'bg-gray-800 text-white' : ''}">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                        <span>What's New</span>
                    </a>
                    <a href="premiunplas.html" class="flex items-center space-x-3 px-3 py-2 text-gray-300 hover:bg-gray-800 rounded-md transition-colors ${currentPage === 'premiunplas' ? 'bg-gray-800 text-white' : ''}">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M5 17v4m-2-2h4M12 3v4M10 5h4M12 17v4m-2-2h4M19 3v4M17 5h4M19 17v4m-2-2h4"></path></svg>
                        <span>Premium Plans</span>
                    </a>
                    <a href="apiacess.html" class="flex items-center space-x-3 px-3 py-2 text-gray-300 hover:bg-gray-800 rounded-md transition-colors ${currentPage === 'apiacess' ? 'bg-gray-800 text-white' : ''}">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"></path></svg>
                        <span>API Access</span>
                    </a>
                    <a href="settings.html" class="flex items-center space-x-3 px-3 py-2 text-gray-300 hover:bg-gray-800 rounded-md transition-colors ${currentPage === 'settings' ? 'bg-gray-800 text-white' : ''}">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75"></path></svg>
                        <span>Settings</span>
                    </a>
                    <a href="#" class="flex items-center justify-between px-3 py-2 text-gray-300 hover:bg-gray-800 rounded-md transition-colors">
                        <div class="flex items-center space-x-3">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /><path stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" /></svg>
                            <span>Learn</span>
                        </div>
                        <svg class="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    </a>
                    <a href="#" class="flex items-center justify-between px-3 py-2 text-gray-300 hover:bg-gray-800 rounded-md transition-colors">
                        <div class="flex items-center space-x-3">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            <span>FAQ & Help</span>
                        </div>
                        <svg class="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    </a>
                </div>
            </nav>

            <div class="mt-auto pt-4 border-t border-gray-600">
                <div class="flex items-center justify-between text-xs text-gray-500 px-3">
                    <div class="flex space-x-2">
                        <a href="#">Terms</a>
                        <a href="#">DMCA</a>
                        <a href="#">Affiliates</a>
                    </div>
                </div>
            </div>
        </aside>
    `;
}

// Função para inicializar a sidebar
function initSidebar(currentPage = '') {
    const sidebarContainer = document.getElementById('sidebar-container');
    if (sidebarContainer) {
        sidebarContainer.innerHTML = createSidebar(currentPage);
    }
}