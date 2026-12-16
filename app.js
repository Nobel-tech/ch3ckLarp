const LOG_LINES = [
  "================================================================================",
  "Ch3ckMat3 Jailbreak Utility v2.7.4 (Build 27B104)",
  "Target OS Range: iOS 26.0 - 27.2.1 (arm64e / arm64)",
  "Architecture: Darwin Kernel Version 27.2.0: Mon Nov 16 14:22:10 PST 2026",
  "Device Identifier: iPhone18,2 (D94AP)",
  "================================================================================",
  "",
  "[00:00.001] [Ch3ckMat3::Core] Initializing exploit runtime environment...",
  "[00:00.014] [Ch3ckMat3::Core] Verified OS build: iOS 27.2.1 (27C52) - Supported.",
  "[00:00.028] [Ch3ckMat3::Sandbox] Allocating userland heap spray buffers (0x120000000 - 0x160000000)...",
  "[00:00.045] [Ch3ckMat3::Exploit] Triggering Mach port race condition in IOKit surface driver...",
  "[00:00.112] [Ch3ckMat3::Exploit] Port UAF achieved! Corrupting ipc_kmsg header at 0xffffffe00481a900",
  "[00:00.189] [Ch3ckMat3::Kernel] Obtained tfp0 / kernel read-write primitive via IOSurfaceRootUserClient",
  "[00:00.210] [Ch3ckMat3::Kernel] Kernel base slid to 0xfffffff007004000 (kaslr_slide = 0x0000000018400000)",
  "[00:00.245] [Ch3ckMat3::PPL] Bypassing Page Protection Layer (PPL) via hardware page table remap...",
  "[00:00.310] [Ch3ckMat3::PPL] PPL write access confirmed. Patching pmap_enter_options_addr...",
  "[00:00.355] [Ch3ckMat3::TrustCache] Injecting custom CDHashes into static TrustCache...",
  "[00:00.360] [Ch3ckMat3::PPL] Patching kernel symbol _kauth_cred_issuser at 0xfffffff0cdd640fb -> 0x4eb13b9046685257",
  "[00:00.382] [Ch3ckMat3::PAC] Resolving PAC signature for pointer 0xfffffff0bd3c2d6d -> 0xf465e150bd9c66b3",
  "[00:00.414] [Ch3ckMat3::PPL] Neutralizing SPTM frame protection check at 0xfffffff07c031199 -> 0x17a0ca6e0822e8f3",
  "[00:00.431] [Ch3ckMat3::TrustCache] Hooking AMFI trust evaluation routine offset 0xfffffff0915ef6d1 -> 0x16cb0fb39a1de644",
  "[00:00.463] [Ch3ckMat3::TrustCache] Verifying kread64/kwrite64 stability on address 0xfffffff07b65a6a4 -> 0x82ff5d2a386ecbe0",
  "[00:00.496] [Ch3ckMat3::Sandbox] Patching kernel symbol _kauth_cred_issuser at 0xfffffff0d241330b -> 0x38df6ec4ce4a2bbd",
  "[00:00.533] [Ch3ckMat3::Dyld] Bypassing Seatbelt MACF policy hook index 0xfffffff057229389 -> 0x471ecd7b27cd8130",
  "[00:00.578] [Ch3ckMat3::AMFI] Resolving PAC signature for pointer 0xfffffff027be3111 -> 0x28c267976142ea7d",
  "[00:00.604] [Ch3ckMat3::AMFI] Neutralizing SPTM frame protection check at 0xfffffff053b7a3a6 -> 0x1b1f9163ce9ff57f",
  "[00:00.642] [Ch3ckMat3::VFS] Verifying kread64/kwrite64 stability on address 0xfffffff02ff49b78 -> 0xfc1b8ca1f91e1d4c",
  "[00:00.669] [Ch3ckMat3::PPL] Verifying kread64/kwrite64 stability on address 0xfffffff05b0dbb41 -> 0xb0ee89aed453dd32",
  "[00:00.703] [Ch3ckMat3::AMFI] Neutralizing SPTM frame protection check at 0xfffffff04139d32c -> 0x21ce5dd2b45ed1f0",
  "[00:00.719] [Ch3ckMat3::TrustCache] Appending ad-hoc binary hash to dynamic TrustCache: 0xfffffff0246d3f31 -> 0x4b982ef8daf61a26",
  "[00:00.761] [Ch3ckMat3::PPL] Remapping rootfs snapshot mount flags at 0xfffffff057294739 -> 0xb2bc372f7412b293",
  "[00:00.802] [Ch3ckMat3::AMFI] Validating page table entry (PTE) mapping at 0xfffffff06ec42e08 -> 0x45a240ae5af30553",
  "[00:00.838] [Ch3ckMat3::Sandbox] Resolving PAC signature for pointer 0xfffffff0abf00273 -> 0x3bcfbe01a28defe3",
  "[00:00.870] [Ch3ckMat3::TrustCache] Validating page table entry (PTE) mapping at 0xfffffff08656af72 -> 0x551b4cf36123fdf7",
  "[00:00.914] [Ch3ckMat3::Launchd] Hooking AMFI trust evaluation routine offset 0xfffffff0bf42e12f -> 0xe7c524a55304317f",
  "[00:00.953] [Ch3ckMat3::Kernel] Hooking AMFI trust evaluation routine offset 0xfffffff0e261a7ab -> 0xde177b4e0837b8a3",
  "[00:00.978] [Ch3ckMat3::Dyld] Appending ad-hoc binary hash to dynamic TrustCache: 0xfffffff020f1bc81 -> 0xf9c349e03602f8ac",
  "[00:01.023] [Ch3ckMat3::AMFI] Hooking AMFI trust evaluation routine offset 0xfffffff0b7cad415 -> 0x754821d07fcd9eb1",
  "[00:01.066] [Ch3ckMat3::VFS] Validating page table entry (PTE) mapping at 0xfffffff053cf2fde -> 0x4f22faf823bed01d",
  "[00:01.104] [Ch3ckMat3::Launchd] Verifying kread64/kwrite64 stability on address 0xfffffff0534308bc -> 0xa5a76d79bf3c4c06",
  "[00:01.132] [Ch3ckMat3::Dyld] Bypassing Seatbelt MACF policy hook index 0xfffffff0482567b8 -> 0x927050a82369b584",
  "[00:01.162] [Ch3ckMat3::PPL] Patching kernel symbol _kauth_cred_issuser at 0xfffffff0ec713d96 -> 0x37209bdf1c11f735",
  "[00:01.197] [Ch3ckMat3::PAC] Remapping rootfs snapshot mount flags at 0xfffffff0a8ae4334 -> 0x72801c4510435a10",
  "[00:01.224] [Ch3ckMat3::VFS] Verifying kread64/kwrite64 stability on address 0xfffffff0505cacec -> 0x9da0365bf89897b9",
  "[00:01.266] [Ch3ckMat3::Kernel] Resolving PAC signature for pointer 0xfffffff0be849217 -> 0x9976e334e2817efd",
  "[00:01.305] [Ch3ckMat3::Sandbox] Bypassing Seatbelt MACF policy hook index 0xfffffff02c8eaee9 -> 0x7f4cc69a4b22d308",
  "[00:01.325] [Ch3ckMat3::VFS] Patching kernel symbol _kauth_cred_issuser at 0xfffffff0c8db0672 -> 0xc83cfe0be037e5ed",
  "[00:01.348] [Ch3ckMat3::Launchd] Validating page table entry (PTE) mapping at 0xfffffff091f76d1c -> 0x2b3dbd5ce9a1fa6f",
  "[00:01.390] [Ch3ckMat3::Sandbox] Verifying kread64/kwrite64 stability on address 0xfffffff0abe578c7 -> 0x3720797d32ebd689",
  "[00:01.416] [Ch3ckMat3::PAC] Verifying kread64/kwrite64 stability on address 0xfffffff0d754108f -> 0x97c5421eec24a3c5",
  "[00:01.460] [Ch3ckMat3::Kernel] Neutralizing SPTM frame protection check at 0xfffffff062fbe43b -> 0x14fc6d827d154385",
  "[00:01.478] [Ch3ckMat3::AMFI] Appending ad-hoc binary hash to dynamic TrustCache: 0xfffffff04d4cbf37 -> 0x4da9c2a90ed42f1a",
  "[00:01.521] [Ch3ckMat3::PPL] Resolving PAC signature for pointer 0xfffffff0cb5e4bcf -> 0xe0e6e6607c69dee1",
  "[00:01.538] [Ch3ckMat3::Launchd] Validating page table entry (PTE) mapping at 0xfffffff030de435d -> 0x89ac1b1ea8e56e0c",
  "[00:01.583] [Ch3ckMat3::Launchd] Validating page table entry (PTE) mapping at 0xfffffff053dac043 -> 0xef57c59a8715a103",
  "[00:01.617] [Ch3ckMat3::Dyld] Hooking AMFI trust evaluation routine offset 0xfffffff0fdcd465e -> 0xd1590f538a0f4efb",
  "[00:01.655] [Ch3ckMat3::TrustCache] Appending ad-hoc binary hash to dynamic TrustCache: 0xfffffff076245bfa -> 0xbbf3ad39fec21bbe",
  "[00:01.690] [Ch3ckMat3::AMFI] Injecting libhooker-ng substrate into pid 0xfffffff0f64d1bcb -> 0x8394988f847fd9b4",
  "[00:01.708] [Ch3ckMat3::TrustCache] Hooking AMFI trust evaluation routine offset 0xfffffff02064005c -> 0x15628059568cc69b",
  "[00:01.741] [Ch3ckMat3::Launchd] Hooking AMFI trust evaluation routine offset 0xfffffff0a6a402f2 -> 0x11d7425638602ab6",
  "[00:01.758] [Ch3ckMat3::Kernel] Hooking AMFI trust evaluation routine offset 0xfffffff0214125c6 -> 0x180aadfbe7c99b26",
  "[00:01.800] [Ch3ckMat3::AMFI] Resolving PAC signature for pointer 0xfffffff0939fbc50 -> 0x574a493b3ceddf2d",
  "[00:01.836] [Ch3ckMat3::VFS] Hooking AMFI trust evaluation routine offset 0xfffffff09a0b3c33 -> 0xc92da22b21df306f",
  "[00:01.880] [Ch3ckMat3::VFS] Hooking AMFI trust evaluation routine offset 0xfffffff0d8dcd19f -> 0xdeb81f9d7914c120",
  "[00:01.908] [Ch3ckMat3::TrustCache] Resolving PAC signature for pointer 0xfffffff028d0752b -> 0x7e595ed3a8b317fa",
  "[00:01.934] [Ch3ckMat3::Dyld] Remapping rootfs snapshot mount flags at 0xfffffff0878eedb3 -> 0xcaa4b71add2467ac",
  "[00:01.950] [Ch3ckMat3::PPL] Patching kernel symbol _kauth_cred_issuser at 0xfffffff07712303a -> 0x66dc8907ba6c34ab",
  "[00:01.990] [Ch3ckMat3::PPL] Hooking AMFI trust evaluation routine offset 0xfffffff0410c0c00 -> 0x994a05e430b187ef",
  "[00:02.019] [Ch3ckMat3::PAC] Remapping rootfs snapshot mount flags at 0xfffffff03ef91276 -> 0x866ecb15474ebc19",
  "[00:02.041] [Ch3ckMat3::PPL] Injecting libhooker-ng substrate into pid 0xfffffff0deda8bbb -> 0xeb20a56edc815fe7",
  "[00:02.073] [Ch3ckMat3::PPL] Patching kernel symbol _kauth_cred_issuser at 0xfffffff0b6f2f7b8 -> 0x9a63f881ffd0f9d5",
  "[00:02.114] [Ch3ckMat3::Kernel] Resolving PAC signature for pointer 0xfffffff0fd2662e9 -> 0xe9441fa5c0e9ab30",
  "[00:02.136] [Ch3ckMat3::PAC] Remapping rootfs snapshot mount flags at 0xfffffff08c52fa17 -> 0x46b824817b3a4e3e",
  "[00:02.178] [Ch3ckMat3::Dyld] Patching kernel symbol _kauth_cred_issuser at 0xfffffff03a25a888 -> 0x108d4127610461e3",
  "[00:02.205] [Ch3ckMat3::Sandbox] Injecting libhooker-ng substrate into pid 0xfffffff0590617f2 -> 0xc253d2186c4a37ea",
  "[00:02.250] [Ch3ckMat3::Launchd] Injecting libhooker-ng substrate into pid 0xfffffff037a0c3d7 -> 0x5bf50b52309d258c",
  "[00:02.271] [Ch3ckMat3::Kernel] Neutralizing SPTM frame protection check at 0xfffffff0cc594585 -> 0x1f9aea4b8acd4e10",
  "[00:02.309] [Ch3ckMat3::AMFI] Patching kernel symbol _kauth_cred_issuser at 0xfffffff01cd620c2 -> 0x8a0ecfea958ca9ba",
  "[00:02.340] [Ch3ckMat3::Launchd] Validating page table entry (PTE) mapping at 0xfffffff01e8fa8e0 -> 0x92010c62f5f59b22",
  "[00:02.357] [Ch3ckMat3::PAC] Resolving PAC signature for pointer 0xfffffff0a8543881 -> 0xbcdabacc1165e210",
  "[00:02.399] [Ch3ckMat3::TrustCache] Remapping rootfs snapshot mount flags at 0xfffffff02eb0e38a -> 0xf3e9de99f10c718b",
  "[00:02.432] [Ch3ckMat3::TrustCache] Neutralizing SPTM frame protection check at 0xfffffff0a8326856 -> 0xae8fc9650a2c827e",
  "[00:02.449] [Ch3ckMat3::Dyld] Neutralizing SPTM frame protection check at 0xfffffff0a0b2b633 -> 0x60fd9d3f85d51695",
  "[00:02.493] [Ch3ckMat3::Sandbox] Hooking AMFI trust evaluation routine offset 0xfffffff0bb73295b -> 0x606e5a9ab758588d",
  "[00:02.515] [Ch3ckMat3::Sandbox] Remapping rootfs snapshot mount flags at 0xfffffff031813d25 -> 0xb53f8a28abf3e3fc",
  "[00:02.539] [Ch3ckMat3::VFS] Bypassing Seatbelt MACF policy hook index 0xfffffff0fdd4253b -> 0xff8c485bc07a30f2",
  "[00:02.556] [Ch3ckMat3::Kernel] Injecting libhooker-ng substrate into pid 0xfffffff0af044aed -> 0xa02059e4ff9ab5c2",
  "[00:02.574] [Ch3ckMat3::PPL] Verifying kread64/kwrite64 stability on address 0xfffffff0469147eb -> 0x53e42caf8181a8cc",
  "[00:02.593] [Ch3ckMat3::AMFI] Resolving PAC signature for pointer 0xfffffff0f117dac3 -> 0x6e9953d23e896c64",
  "[00:02.617] [Ch3ckMat3::PAC] Injecting libhooker-ng substrate into pid 0xfffffff0e5704f32 -> 0xc41b31438b10550c",
  "[00:02.641] [Ch3ckMat3::Launchd] Patching kernel symbol _kauth_cred_issuser at 0xfffffff0baf91531 -> 0x9dfa6a56d12dbc9a",
  "[00:02.665] [Ch3ckMat3::PPL] Validating page table entry (PTE) mapping at 0xfffffff053b409ef -> 0xf3c436571d8cbbac",
  "[00:02.683] [Ch3ckMat3::Launchd] Validating page table entry (PTE) mapping at 0xfffffff055b89cd9 -> 0xaad620ab48212ddb",
  "[00:02.704] [Ch3ckMat3::AMFI] Hooking AMFI trust evaluation routine offset 0xfffffff0bfffcfd2 -> 0xea587e8aa25d6b29",
  "[00:02.727] [Ch3ckMat3::Launchd] Injecting libhooker-ng substrate into pid 0xfffffff050497b71 -> 0xf87d1c78e7c421c7",
  "[00:02.769] [Ch3ckMat3::Kernel] Resolving PAC signature for pointer 0xfffffff0b2607723 -> 0xe450281c6c6f7633",
  "[00:02.792] [Ch3ckMat3::Kernel] Patching kernel symbol _kauth_cred_issuser at 0xfffffff06563f616 -> 0x317d65a0c56811cd",
  "[00:02.827] [Ch3ckMat3::Sandbox] Validating page table entry (PTE) mapping at 0xfffffff0cdc14f1f -> 0x9d3aed99711c21c9",
  "[00:02.864] [Ch3ckMat3::Dyld] Verifying kread64/kwrite64 stability on address 0xfffffff01279b6a6 -> 0x23432e611ca3c448",
  "[00:02.909] [Ch3ckMat3::PAC] Verifying kread64/kwrite64 stability on address 0xfffffff0193923de -> 0x6e84f058d5a804eb",
  "[00:02.942] [Ch3ckMat3::Launchd] Validating page table entry (PTE) mapping at 0xfffffff07e068097 -> 0x1ab54bde20a04502",
  "[00:02.966] [Ch3ckMat3::AMFI] Patching kernel symbol _kauth_cred_issuser at 0xfffffff0f61fecc0 -> 0x45c7936c5b9962c6",
  "[00:03.002] [Ch3ckMat3::TrustCache] Resolving PAC signature for pointer 0xfffffff06a8aaeca -> 0x9f5486b7c7b5b2bc",
  "[00:03.045] [Ch3ckMat3::Dyld] Neutralizing SPTM frame protection check at 0xfffffff0cfddc3d9 -> 0xfcfedb992790cebd",
  "[00:03.089] [Ch3ckMat3::TrustCache] Validating page table entry (PTE) mapping at 0xfffffff0dcc56569 -> 0x3d534dd0cf8ebc5a",
  "[00:03.132] [Ch3ckMat3::Dyld] Patching kernel symbol _kauth_cred_issuser at 0xfffffff03dea9493 -> 0xfcab3301bc8f7d29",
  "[00:03.157] [Ch3ckMat3::Dyld] Hooking AMFI trust evaluation routine offset 0xfffffff0544d610b -> 0xd991603f28c13091",
  "[00:03.194] [Ch3ckMat3::PPL] Remapping rootfs snapshot mount flags at 0xfffffff0ef465290 -> 0xebccc47709e9db0a",
  "[00:03.224] [Ch3ckMat3::TrustCache] Hooking AMFI trust evaluation routine offset 0xfffffff0e10bd1d0 -> 0x85d66ed4eb1fa9f2",
  "[00:03.250] [Ch3ckMat3::Sandbox] Hooking AMFI trust evaluation routine offset 0xfffffff049118497 -> 0xb8f7ef5a060edf5b",
  "[00:03.271] [Ch3ckMat3::Dyld] Bypassing Seatbelt MACF policy hook index 0xfffffff0575287aa -> 0x21c58ef0dd463c09",
  "[00:03.316] [Ch3ckMat3::Sandbox] Bypassing Seatbelt MACF policy hook index 0xfffffff0b43825b5 -> 0x7651529e8268690b",
  "[00:03.352] [Ch3ckMat3::Launchd] Bypassing Seatbelt MACF policy hook index 0xfffffff01710d430 -> 0xf08596db1d870966",
  "[00:03.375] [Ch3ckMat3::PAC] Neutralizing SPTM frame protection check at 0xfffffff053f59a85 -> 0x2bc044fc09cb3942",
  "[00:03.409] [Ch3ckMat3::Dyld] Bypassing Seatbelt MACF policy hook index 0xfffffff0ca81edd9 -> 0x604d281fc9535b63",
  "[00:03.437] [Ch3ckMat3::Launchd] Resolving PAC signature for pointer 0xfffffff0729c2ae3 -> 0xa39b462de645f129",
  "[00:03.458] [Ch3ckMat3::Sandbox] Patching kernel symbol _kauth_cred_issuser at 0xfffffff0c572f3d0 -> 0x106ed6e36fa17735",
  "[00:03.489] [Ch3ckMat3::Launchd] Hooking AMFI trust evaluation routine offset 0xfffffff06d3d9e56 -> 0x21e9cdaa6e6981a3",
  "[00:03.534] [Ch3ckMat3::AMFI] Neutralizing SPTM frame protection check at 0xfffffff0605cc686 -> 0xe9178793a9d3c2e6",
  "[00:03.552] [Ch3ckMat3::Sandbox] Verifying kread64/kwrite64 stability on address 0xfffffff05f2d4796 -> 0x788c7015aab97e49",
  "[00:03.577] [Ch3ckMat3::Dyld] Appending ad-hoc binary hash to dynamic TrustCache: 0xfffffff09dedf9fb -> 0x411c6eb62095eef6",
  "[00:03.605] [Ch3ckMat3::Dyld] Validating page table entry (PTE) mapping at 0xfffffff0ad9262af -> 0x5d0b0d1a91b0e1d9",
  "[00:03.632] [Ch3ckMat3::Launchd] Patching kernel symbol _kauth_cred_issuser at 0xfffffff05dcabfb7 -> 0x45ce884149732d6c",
  "[00:03.660] [Ch3ckMat3::AMFI] Injecting libhooker-ng substrate into pid 0xfffffff08118e364 -> 0xbcf5e81e71316269",
  "[00:03.681] [Ch3ckMat3::Launchd] Injecting libhooker-ng substrate into pid 0xfffffff0db323e35 -> 0xcc67f831cbc84759",
  "[00:03.701] [Ch3ckMat3::PPL] Appending ad-hoc binary hash to dynamic TrustCache: 0xfffffff093f4a9a9 -> 0xb2086977a9f25336",
  "[00:03.735] [Ch3ckMat3::AMFI] Resolving PAC signature for pointer 0xfffffff0e1843324 -> 0xd04a96c4f3b63fe1",
  "[00:03.757] [Ch3ckMat3::Sandbox] Hooking AMFI trust evaluation routine offset 0xfffffff0de7ae7f6 -> 0x35b8fd4b32fa2de8",
  "[00:03.772] [Ch3ckMat3::Kernel] Hooking AMFI trust evaluation routine offset 0xfffffff089a28903 -> 0xe98868dd9c7c7377",
  "[00:03.811] [Ch3ckMat3::PPL] Injecting libhooker-ng substrate into pid 0xfffffff07a18ce4c -> 0xb1384ddce2d9de5d",
  "[00:03.844] [Ch3ckMat3::TrustCache] Remapping rootfs snapshot mount flags at 0xfffffff08e8f8095 -> 0x4e75c3b4664fa663",
  "[00:03.863] [Ch3ckMat3::Kernel] Resolving PAC signature for pointer 0xfffffff0d7468f59 -> 0x4805f9076cd66193",
  "[00:03.883] [Ch3ckMat3::Launchd] Injecting libhooker-ng substrate into pid 0xfffffff01cdb1ca4 -> 0x4fcb75468eb22579",
  "[00:03.927] [Ch3ckMat3::PPL] Injecting libhooker-ng substrate into pid 0xfffffff0322282e1 -> 0x86f2dbfecd29a36f",
  "[00:03.963] [Ch3ckMat3::Launchd] Verifying kread64/kwrite64 stability on address 0xfffffff0a86f9025 -> 0xf4347d51c1581092",
  "[00:03.992] [Ch3ckMat3::Launchd] Remapping rootfs snapshot mount flags at 0xfffffff0e4a02e53 -> 0x9c41561be827a1b9",
  "[00:04.021] [Ch3ckMat3::PAC] Injecting libhooker-ng substrate into pid 0xfffffff08337c599 -> 0xd074718e425a609f",
  "[00:04.043] [Ch3ckMat3::Sandbox] Verifying kread64/kwrite64 stability on address 0xfffffff08c0e8cd8 -> 0x4d3f3799a07295e9",
  "[00:04.066] [Ch3ckMat3::VFS] Resolving PAC signature for pointer 0xfffffff0c6aae05b -> 0x4c07c57449257af1",
  "[00:04.089] [Ch3ckMat3::AMFI] Bypassing Seatbelt MACF policy hook index 0xfffffff0f49d681d -> 0x24a0bccb8a476a87",
  "[00:04.108] [Ch3ckMat3::PAC] Hooking AMFI trust evaluation routine offset 0xfffffff0720e99d3 -> 0x371e3ee2b1a6b1f1",
  "[00:04.145] [Ch3ckMat3::TrustCache] Resolving PAC signature for pointer 0xfffffff07a34c854 -> 0x64b4a48268586eba",
  "[00:04.177] [Ch3ckMat3::VFS] Remapping rootfs snapshot mount flags at 0xfffffff01ff0a55c -> 0xe5385b0e34f3193c",
  "[00:04.205] [Ch3ckMat3::Dyld] Neutralizing SPTM frame protection check at 0xfffffff0c20dcb6e -> 0xeb52ca5805000bc6",
  "[00:04.248] [Ch3ckMat3::Dyld] Injecting libhooker-ng substrate into pid 0xfffffff0118267c4 -> 0x6a0cdd7cf1578470",
  "[00:04.272] [Ch3ckMat3::Dyld] Remapping rootfs snapshot mount flags at 0xfffffff099c8d2ab -> 0xcc10fa52bf5d2fdf",
  "[00:04.304] [Ch3ckMat3::TrustCache] Injecting libhooker-ng substrate into pid 0xfffffff0482c043f -> 0x7f92f25e45df16b6",
  "[00:04.334] [Ch3ckMat3::Kernel] Remapping rootfs snapshot mount flags at 0xfffffff0660c95ee -> 0xbddc3e13ab3b4d37",
  "[00:04.374] [Ch3ckMat3::Dyld] Validating page table entry (PTE) mapping at 0xfffffff0e72b6108 -> 0xfb67146a77a6e17c",
  "[00:04.393] [Ch3ckMat3::Launchd] Patching kernel symbol _kauth_cred_issuser at 0xfffffff0f82c7d7b -> 0xa78648f864de82e6",
  "[00:04.426] [Ch3ckMat3::Kernel] Resolving PAC signature for pointer 0xfffffff0b48b3dbe -> 0x32bd33886db99102",
  "[00:04.468] [Ch3ckMat3::VFS] Validating page table entry (PTE) mapping at 0xfffffff01cdf742b -> 0x710cf37342999aa4",
  "[00:04.493] [Ch3ckMat3::TrustCache] Injecting libhooker-ng substrate into pid 0xfffffff063ac2ab9 -> 0xd2dff33556666f9f",
  "[00:04.536] [Ch3ckMat3::Dyld] Appending ad-hoc binary hash to dynamic TrustCache: 0xfffffff0d083b73a -> 0xe4f8fd72f3821cfd",
  "[00:04.564] [Ch3ckMat3::Sandbox] Resolving PAC signature for pointer 0xfffffff088660765 -> 0xcfc00dc804f64d86",
  "[00:04.596] [Ch3ckMat3::Kernel] Bypassing Seatbelt MACF policy hook index 0xfffffff049669fa7 -> 0x2190f938a66fd7f7",
  "[00:04.635] [Ch3ckMat3::Kernel] Patching kernel symbol _kauth_cred_issuser at 0xfffffff04f4df561 -> 0xe6d7b3b833094d35",
  "[00:04.650] [Ch3ckMat3::PAC] Hooking AMFI trust evaluation routine offset 0xfffffff030500494 -> 0xbb61a7b1793b4c32",
  "[00:04.668] [Ch3ckMat3::TrustCache] Injecting libhooker-ng substrate into pid 0xfffffff0c31022f0 -> 0xd4536f1d41992fdf",
  "[00:04.694] [Ch3ckMat3::PAC] Neutralizing SPTM frame protection check at 0xfffffff0ab749245 -> 0xcf780e3ff6b751f7",
  "[00:04.731] [Ch3ckMat3::PPL] Validating page table entry (PTE) mapping at 0xfffffff05fa03f26 -> 0xa424aed51bac5c15",
  "[00:04.746] [Ch3ckMat3::Sandbox] Neutralizing SPTM frame protection check at 0xfffffff0bd66a1bd -> 0x758b252360141de9",
  "[00:04.791] [Ch3ckMat3::TrustCache] Resolving PAC signature for pointer 0xfffffff0a793b9b4 -> 0xe4a057a7b0cc1b3b",
  "[00:04.826] [Ch3ckMat3::TrustCache] Resolving PAC signature for pointer 0xfffffff0c27b3d90 -> 0x5d3485c5c5c14eb4",
  "[00:04.868] [Ch3ckMat3::PPL] Neutralizing SPTM frame protection check at 0xfffffff0d85aca46 -> 0x68e258880a8381be",
  "[00:04.900] [Ch3ckMat3::Dyld] Bypassing Seatbelt MACF policy hook index 0xfffffff021a72609 -> 0xb5c5650c8186a576",
  "[00:04.925] [Ch3ckMat3::Kernel] Remapping rootfs snapshot mount flags at 0xfffffff0e284476c -> 0x2b0498637d7ddbed",
  "[00:04.953] [Ch3ckMat3::AMFI] Injecting libhooker-ng substrate into pid 0xfffffff0c5122df8 -> 0x7f7c15ea272a6d8e",
  "[00:04.973] [Ch3ckMat3::Launchd] Appending ad-hoc binary hash to dynamic TrustCache: 0xfffffff0adac6e83 -> 0xfb6c1016cee624d0",
  "[00:05.005] [Ch3ckMat3::VFS] Injecting libhooker-ng substrate into pid 0xfffffff07f81cf4f -> 0xcb2488a3d36357b6",
  "[00:05.038] [Ch3ckMat3::Sandbox] Bypassing Seatbelt MACF policy hook index 0xfffffff0ea09dfa0 -> 0xe4aac9a33ed8c56c",
  "[00:05.082] [Ch3ckMat3::PPL] Appending ad-hoc binary hash to dynamic TrustCache: 0xfffffff0f1b294de -> 0x4e6dd58b7367c28d",
  "[00:05.121] [Ch3ckMat3::VFS] Neutralizing SPTM frame protection check at 0xfffffff0ac3eb2d5 -> 0x7105716bab0e664e",
  "[00:05.146] [Ch3ckMat3::Kernel] Injecting libhooker-ng substrate into pid 0xfffffff0e9d80b8d -> 0x3e8d0e87533420e6",
  "",
  "[00:09.840] [Ch3ckMat3::Bootstrap] Extracting bootstrap_27.tar.zst to /var/jb...",
  "[00:09.912] [Ch3ckMat3::Bootstrap] Setting permissions (0755) on /var/jb/usr/bin/dpkg",
  "[00:09.945] [Ch3ckMat3::Bootstrap] Registering launchdaemons in /var/jb/Library/LaunchDaemons...",
  "[00:09.980] [Ch3ckMat3::SpringBoard] Triggering userspace reboot (launchctl reboot userspace)...",
  "[00:10.000] [Ch3ckMat3::Core] Ch3ckMat3 completed successfully! Welcome to rootless iOS 27.2.1."
];

const logOutput = document.getElementById("log-output");
let timer = null;

function runLog() {
  if (timer) clearInterval(timer);
  logOutput.textContent = "";
  let idx = 0;
  timer = setInterval(() => {
    if (idx >= LOG_LINES.length) {
      clearInterval(timer);
      timer = null;
      return;
    }
    logOutput.textContent += LOG_LINES[idx] + "\n";
    logOutput.scrollTop = logOutput.scrollHeight;
    idx++;
  }, 25);
}

document.getElementById("btn-run").addEventListener("click", runLog);
document.getElementById("btn-clear").addEventListener("click", () => {
  if (timer) clearInterval(timer);
  logOutput.textContent = "";
});

document.getElementById("btn-respring").addEventListener("click", () => {
  logOutput.textContent += "\n[UI] Simulated Restart SpringBoard triggered.\n";
  logOutput.scrollTop = logOutput.scrollHeight;
});

document.getElementById("btn-reboot").addEventListener("click", () => {
  logOutput.textContent += "\n[UI] Simulated Reboot Userspace triggered.\n";
  logOutput.scrollTop = logOutput.scrollHeight;
});

document.getElementById("btn-settings").addEventListener("click", () => {
  document.getElementById("modal-settings").classList.remove("hidden");
});

document.getElementById("btn-credits").addEventListener("click", () => {
  document.getElementById("modal-credits").classList.remove("hidden");
});

document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.getAttribute("data-close")).classList.add("hidden");
  });
});

document.getElementById("theme-select").addEventListener("change", (e) => {
  document.body.className = e.target.value;
});

runLog();
