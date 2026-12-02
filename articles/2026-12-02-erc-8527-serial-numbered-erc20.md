---
title: "Giving Every ERC-20 Token Unit an Identity"
excerpt: "An introduction to ERC-8527: Serial-Numbered ERC-20 Tokens — unit-level identity, precise transfers and traceability, with full ERC-20 compatibility."
tags: ["ERC-8527", "ERC-20", "Ethereum", "Standard"]
---

## [ERC-8527: Serial-Numbered ERC-20 Tokens](https://eips.ethereum.org/EIPS/eip-8527)

## TL;DR

ERC-8527: Serial-Numbered ERC-20 Tokens is an asset protocol that assigns a distinct serial number to every indivisible unit of an ERC-20 token. It preserves ERC-20 compatibility while enabling unit-level identity, precise transfers, and traceability throughout the asset's lifecycle.

The protocol follows a **Minimal Core, Rich Extensions** design philosophy. The core provides three capabilities: transfers by serial, transferable balance queries, and defragmentation. Four optional extensions—acceptance check, multi-reason freezing, classification, and on-behalf defragmentation—enable more granular asset management and a wider range of use cases, providing a new foundation for asset modeling in stablecoins, real-world assets (RWAs), tokenomics, and beyond.

Our goal is to keep the core protocol simple and stable while enabling the community to contribute new extensions and explore the possibilities opened up by tokens with individual identities.

## 1. Motivation and Design Philosophy

In the early days of cryptocurrency, attention was primarily focused on the value and circulation of tokens rather than their individual identities. As on-chain security becomes increasingly complex and asset tokenization continues to evolve, giving tokens identifiable and traceable individual identities is becoming an increasingly important foundational capability.

In traditional finance, each banknote carries a unique serial number that identifies it and provides a basis for tracing its circulation. The Bitcoin Ordinals protocol explored a similar idea by assigning a distinct ordinal number to each satoshi. BRC-20, however, does not fully leverage this identity mechanism. Its protocol rules are not enforced at Bitcoin's consensus layer; instead, they rely on off-chain indexing and interpretation.

Meanwhile, although ERC-20 serves the issuance and circulation of fungible tokens remarkably well, its limitations become apparent when modeling assets with complex attributes, differentiated rights, or individual identities.

With these considerations in mind, we set out to build a new ERC-20-compatible asset protocol that preserves the liquidity and ecosystem compatibility of fungible tokens while enabling flexible asset modeling, individual token identities, and identification, tracking, and management throughout the asset lifecycle.

ERC-8527 follows a Minimal Core, Rich Extensions design philosophy. It keeps the core protocol simple and general-purpose while supporting complex asset models through a rich set of extensions. Different applications can implement the extensions they need.

Identity lies at the heart of ERC-8527. By assigning a unique serial number to each indivisible token unit, we give that unit an individual, identifiable, and traceable identity. While this increases the engineering complexity of smart contract implementation and gas optimization, it makes asset representation and management simpler and more intuitive at the protocol and user levels.

With individual identities in place, we can manage state at the granularity of a single token unit and associate units with a wide range of attributes, including freezing and classification. This enables more flexible and fine-grained asset management.

It is worth emphasizing that even when only the core protocol is implemented, without attaching any additional attributes or state to serial numbers, individual identity and traceability are valuable capabilities in their own right.

In short, ERC-8527 is guided by three fundamental design principles:

- **Minimal Core, Rich Extensions:** Keep the protocol simple and leave complexity to extensions.
- **Identity First:** Identity is the foundation; attributes and state are capabilities built on top of it.
- **Internalized Complexity:** Keep complexity within the protocol implementation and expose simplicity to its users.

We are willing to take on greater engineering complexity in order to provide simpler, more natural abstractions for asset modeling and protocol users.

## 2. Core Interfaces

Following the Minimal Core, Rich Extensions philosophy, the ERC-8527 core introduces only a small set of fundamental concepts and interfaces, providing a common foundation for identity, asset transfers, and management across extensions.

### 2.1 Core Concepts

- **Unit:** The smallest indivisible unit of a token, corresponding to a value of `1` in the `uint256` amount used by ERC-20.
- **Serial:** A non-negative integer that uniquely identifies a unit. A serial gives each token unit an individual, identifiable identity.
- **Slice:** A set of consecutive serials represented by `(start, amount)`, namely `start`, `start + 1`, …, `start + amount - 1`, where `amount > 0`. Representing consecutive units as slices avoids storing and operating on each serial individually, improving storage and execution efficiency.
- **Defragmentation:** An operation that remaps multiple disjoint slices held by the same account to a newly allocated range of consecutive serials. Much like disk defragmentation, this reduces the number of slices held by an account and can lower the gas cost of subsequent transfers. Defragmentation changes neither the quantity nor the ownership of the units; it changes only their serials. The mapping between old and new serials is recorded in the contract to preserve identity continuity and traceability.

### [2.2 Core Interface Definitions](https://eips.ethereum.org/EIPS/eip-8527#core-interface)

In addition to ERC-20 compatibility, ERC-8527 introduces three core interfaces: transfers by serial, transferable balance, and defragmentation.

```solidity
/// @notice Moves the serials in the slices `(starts[i], amounts[i])` from the caller to `to`.
/// @dev MUST revert if the arrays are empty or differ in length, if any amount is zero, if the
///      slices are not in ascending order of `start` or overlap, if `to` is the zero address,
///      or if any of these serials is not held by the caller or may not currently be moved
///      to `to`.
function transferSlices(address to, uint256[] calldata starts, uint256[] calldata amounts) external returns (bool);

/// @notice The number of serials held by `from` that may currently be moved to `to`.
/// @dev `to` is the zero address for a burn.
function transferableBalanceOf(address from, address to) external view returns (uint256);

/// @notice Gives the units with the serials in the slices `(starts[i], amounts[i])`, held by
///         the caller, new consecutive serials starting at `newStart`.
/// @dev The units receive the new serials in ascending order of their old serials. MUST revert
///      if the arrays are empty or differ in length, if any amount is zero, if the slices are
///      not in ascending order of `start` or overlap, or if any of these serials is not held
///      by the caller.
function defragmentSlices(uint256[] calldata starts, uint256[] calldata amounts) external returns (uint256 newStart);
```

### 2.3 Transfers by Serial

ERC-8527 is compatible with ERC-20 and therefore retains its conventional amount-based transfer interface. In addition, the protocol introduces `transferSlices`, allowing holders to explicitly specify the slices of token serials they wish to transfer.

A conventional ERC-20 transfer specifies only how many units to transfer. A transfer by serial specifies not only how many units to transfer, but also exactly which units are to be transferred.

This mechanism preserves the circulation characteristics of fungible tokens while enabling precise transfers and tracking of specific assets. It also provides a foundation for managing assets with different attributes, states, and rights.

For standard ERC-20 transfers, the contract implementation determines how units are selected. Selection policies may include, but are not limited to, last-in, first-out (LIFO) and first-in, first-out (FIFO). Implementations need to balance gas costs against how units circulate, and different selection policies may be associated with different storage layouts.

![Amount-based transfers versus transfers by serial](/images/erc-8527/transfer-by-serial-en.png)

### 2.4 Transferable Balance

In conventional ERC-20, an account's balance is generally treated as the amount of tokens available for transfer. Under ERC-8527 extensions, however, units with particular serials may be subject to freezing, transfer restrictions, compliance requirements, or other constraints. Some units may therefore be temporarily non-transferable or transferable only to specific addresses.

The core protocol provides `transferableBalanceOf` to query the amount that an account can currently transfer to a specified destination address.

Through this common interface, wallets, smart contracts, and other higher-level applications can obtain the transferable balance for a particular transfer scenario without knowing which extensions a token implements or how its internal restrictions work.

This design encapsulates complex asset management rules within the protocol and its extensions while keeping the external interaction interface simple and general-purpose.

### 2.5 Defragmentation

Assigning an individual serial to each token unit introduces a new engineering challenge: **slice fragmentation**.

As an account receives tokens from different sources, the serials it holds may become distributed across multiple disjoint slices. As the number of slices grows, the contract may need to process more slices when executing transfers, increasing storage operations and gas costs.

To address this issue, ERC-8527 introduces defragmentation into the core protocol. Through `defragmentSlices`, holders can reorganize multiple disjoint slices they own into a single slice with consecutive serials.

Defragmentation changes neither the amount nor the ownership of the tokens. Although units receive new serials, their transaction history remains traceable because the mapping between old and new serials is recorded in the contract.

The mechanism is analogous to disk defragmentation in conventional computer systems: it reorganizes the underlying storage structure to improve the efficiency of subsequent operations without changing the logical meaning of the data itself.

By introducing defragmentation, ERC-8527 provides a sustainable way to optimize gas costs for long-term, large-scale asset circulation while retaining unit-level identity.

![Before and after defragmentation](/images/erc-8527/defragmentation-en.png)

## 3. Extensions

ERC-8527 follows the Minimal Core, Rich Extensions design philosophy. The core protocol provides unit-level identity, asset transfers, and defragmentation, while extensions build on that foundation to introduce richer asset attributes, management rules, and operational mechanisms.

Different types of assets can implement the extensions relevant to their business requirements without incurring unnecessary protocol complexity.

### [3.1 Acceptance Check](https://eips.ethereum.org/EIPS/eip-8527#acceptance-check)

In conventional safe transfer patterns, such as the ERC-777 recipient hook and ERC-1363's `onTransferReceived`, the token contract calls the recipient contract to perform an acceptance check or trigger specific business logic.

These mechanisms, however, have limitations in practice. For mechanisms that rely on dedicated transfer interfaces, the recipient is notified only when the sender explicitly invokes the corresponding interface. Most wallets today still use the ERC-20 `transfer` interface, making it difficult for such mechanisms to provide effective acceptance checks for ordinary wallet users. In addition, calling the recipient contract introduces external execution logic and increases the potential reentrancy attack surface.

With these considerations in mind, ERC-8527 adopts a `STATICCALL`-based acceptance check that separates acceptance checking from business logic execution. The check performs a read-only query, preventing the recipient from modifying on-chain state during the check.

When executing a transfer, the token contract initiates the check whenever the destination contract declares support for the acceptance check interface through ERC-165. The sender does not need to call a dedicated transfer interface, and no additional wallet support is required.

The central idea is to **make acceptance checking an intrinsic capability of the token, rather than a feature the sender must explicitly opt into.**

### [3.2 Freezing and Unfreezing](https://eips.ethereum.org/EIPS/eip-8527#freezing-extension)

Once each token unit has an individual identity, we can associate various attributes and states with that identity.

From an abstract design perspective, these states could be represented through a general-purpose state model. However, given the prevalence and importance of freezing in financial asset management, as well as the distinct workflows associated with it, we chose to define freezing and unfreezing as a separate standardized extension.

Major stablecoins such as USDT and USDC already implement address-level blacklisting mechanisms. In traditional finance, asset restrictions cover a broader range of use cases, including payment holds, pledges, judicial freezes, and pre-authorizations. These use cases often have distinct management rules, authorization models, and operational workflows.

The ERC-8527 freezing extension aims to provide a common, standardized underlying interface for these use cases, allowing wallets, smart contracts, and other higher-level applications to identify and display the freezing status of assets consistently without requiring asset-specific integrations.

ERC-8527 also supports **multi-reason freezing**.

If freezing were represented by a single binary state—frozen or unfrozen—state conflicts could arise when multiple parties have freezing authority or when the same asset is subject to multiple freezing restrictions simultaneously.

For example, a set of token units may first be frozen as collateral and subsequently become subject to a judicial freeze. If releasing the collateral simply changes the state of those units to unfrozen, the judicial freeze would be unintentionally lifted as well. In traditional finance, the coexistence of multiple reasons for freezing an asset is a common scenario.

To address this, ERC-8527 tracks freezing status independently for each reason. Each freeze reason takes effect and is lifted independently. Lifting one reason does not affect other reasons that remain in effect. The corresponding token units cease to be frozen only when the final outstanding reason is lifted.

This design allows freezing to more accurately reflect real-world financial asset control workflows and supports the coexistence of freezing measures across multiple authorities and business scenarios.

Rather than going into the detailed interfaces and design here, we refer interested readers to the relevant sections of the specification:

- [Freezing Extension](https://eips.ethereum.org/EIPS/eip-8527#freezing-extension)
- [Design of the Freezing Extension](https://eips.ethereum.org/EIPS/eip-8527#design-of-the-freezing-extension)

It is particularly important to emphasize that **freezing in ERC-8527 operates at the asset-unit level, not the account-address level.**

Unit-level freezing shifts the target of the restriction from the asset holder to the asset itself. When a range of serials is frozen, the restriction applies to the corresponding token units, regardless of which address holds them when the freeze takes effect. In principle, other unfrozen units held by the same address remain unaffected.

This enables asset administrators to take more precise measures against specific funds without restricting all assets held by an account.

For assets that require both address-level and unit-level freezing, a contract can implement the ERC-8527 freezing extension alongside other address-oriented asset management standards, such as ERC-3643 and ERC-7943, enabling asset controls at different levels of granularity.

### [3.3 Classification](https://eips.ethereum.org/EIPS/eip-8527#classification-extension)

Classification and freezing are two distinct asset management mechanisms built on unit-level identity.

**Classification answers the questions "Where does this unit come from, and where can it go?" Freezing answers the question "Can this unit move right now?"**

A class is a long-term attribute of a token unit, typically determined at issuance. A freeze is a temporary control measure applied to particular units. The two are tracked independently and do not interfere with each other. For example, freezing a unit that can only be transferred to specified addresses does not change its class. Once unfrozen, the unit continues to follow its original class-based transfer rules without any additional state restoration.

Classes may carry specific transfer rules, since one of the main purposes of classification is to allow units of different classes to have different transfer conditions. ERC-8527 exposes `classAllows` as a common interface for checking transfer rules without prescribing the actual business rules, leaving ample design space for different types of assets. Tokens that do not require classification need not implement this extension.

Different classes can be designed for different asset types according to their business requirements:

| Asset type | Typical classification use cases |
| --- | --- |
| Stablecoins | Targeted subsidies, spending vouchers, earmarked funds with expiration dates |
| Securities | Different offering rounds, units with different transfer restriction periods |
| RWAs | Lock-up periods, transfer restrictions for different investor groups |
| Game tokens | Restricted spending, event rewards, in-game currency from different sources |
| Points and incentives | Expiration dates, permitted uses, redemption conditions |
| Tokenomics | Different issuance channels, incentive mechanisms, transfer rules |

Particularly for tokenomics and points-based incentive systems, introducing classification while maintaining ERC-20 compatibility gives mechanism designers greater flexibility to build richer economic models and incentive mechanisms within a unified token system.

#### Asset Describability

Another important design objective of the classification extension is to make digital assets more describable.

Drawing on the metadata design patterns of ERC-721 and ERC-3525, we use `classInfo` to describe information associated with a class, including images, attributes, URIs, and other rich metadata.

This allows assets not only to be recognized and processed by smart contracts, but also to have their classes, attributes, and business semantics presented to human users and AI agents through a standardized description mechanism.

As AI agents increasingly participate in on-chain financial activity, asset describability and machine interpretability will become increasingly important.

#### The Asset Modeling Boundaries of ERC-8527

Every token standard has a scope within which it is suitable for asset modeling, and ERC-8527 is no exception.

ERC-8527 is suited to assets whose units represent the same underlying rights, carry the same face value, and share the same fundamental terms, but where some units need to be individually identified, tracked, or treated differently.

Typical use cases include:

- Stablecoins and deposit certificates that support controls over specific funds;
- Bonds issued in the same tranche and carrying the same underlying rights;
- Subsidies and spending vouchers that can only be transferred to specified addresses;
- In-game currencies and points-based incentive systems.

In these scenarios, the differences between token units primarily concern the source of funds, whether they can be transferred, who can receive them, and when they can be transferred—not the underlying asset rights they represent.

Assets representing different underlying rights should not be combined within a single token contract through ERC-8527's classification mechanism. Such assets should instead use separate contracts or token standards that support independent accounting for different assets, such as ERC-3525, ERC-1155, and ERC-7518.

In other words, **classification is a mechanism for differentiated management of the same asset, not unified accounting for different types of assets.**

This is an important design trade-off ERC-8527 makes between asset expressiveness and ERC-20 compatibility.

### 3.4 On-behalf Defragmentation

The ERC-8527 core already provides a defragmentation interface that allows holders to consolidate multiple disjoint slices into a single consecutive slice, reducing the gas cost of subsequent asset transfers.

During discussions with the community, however, we identified a practical DeFi integration issue. When ERC-8527 tokens are integrated with existing DeFi protocols such as Uniswap, smart contracts such as liquidity pools may gradually accumulate a large number of fragmented slices as transactions occur.

Contracts that have already been deployed and lack the necessary calling or authorization capabilities can neither initiate defragmentation themselves nor authorize another account to perform it through their existing interfaces.

To address this, we introduce an on-behalf defragmentation extension that allows appropriately authorized third parties to perform defragmentation for other accounts.

These third parties may be administrators designated by the asset issuer or specialized infrastructure providing defragmentation services for DeFi protocols.

Since these services may need to work with multiple ERC-8527 tokens, the protocol standardizes both the operational interface and the mechanism for querying defragmentation permissions. This allows service providers to operate across different tokens through a common interface, while enabling asset holders to query which addresses are authorized to perform defragmentation on their behalf.

On-behalf defragmentation does not change the asset's balance, ownership, associated state, or rights. The correspondence between old and new serials remains available on-chain.

This extension allows ERC-8527 to integrate more effectively with the existing DeFi ecosystem without requiring already-deployed DeFi protocols to be upgraded or modified. It also provides a standardized interface for future specialized defragmentation services.

### Summary of Extension Design

The four extensions address different aspects of asset circulation:

| Extension | Core question | Design value |
| --- | --- | --- |
| Acceptance Check | Is the recipient willing to accept the asset? | Security |
| Freezing | Can specific asset units currently be transferred? | Fine-grained asset control |
| Classification | Where does the asset come from, and where can it go? | Programmability and describability |
| On-behalf Defragmentation | How can the transfer efficiency of other accounts be maintained? | DeFi compatibility and engineering efficiency |

These extensions are not intended to create an all-encompassing asset management protocol. Instead, they build on the core abstraction of unit-level identity, standardizing common capabilities with distinct business semantics so that asset issuers can select and combine them according to their needs.

Overall, ERC-8527's extension design follows three main principles:

- **Identity First.** Identity provides the foundation for asset attributes and states. Classification and freezing are capabilities built on identity, each with distinct business semantics.
- **Ecosystem Compatibility.** Enhance asset expressiveness while preserving compatibility with the existing ERC-20 ecosystem wherever possible, rather than requiring the entire ecosystem to adapt to a new token standard.
- **Open Evolution.** Keep the core protocol simple and stable while leaving room for future extensions and community-driven innovation.

We do not expect the extensions currently defined to cover every future asset management requirement. As asset tokenization continues to advance, new asset types, use cases, and management requirements will continue to emerge.

We hope ERC-8527 will become more than a token standard: an open and sustainably evolving asset protocol framework. The community can propose, design, and contribute new standardized extensions based on real-world requirements, collectively enriching the protocol's asset representation and management capabilities without frequently modifying the core.

For a more detailed discussion of the protocol's design philosophy, technical choices, and underlying trade-offs, interested readers can refer to the [Design Rationale](https://eips.ethereum.org/assets/eip-8527/rationale) accompanying the specification.

## [4. Security Considerations](https://eips.ethereum.org/EIPS/eip-8527#security-considerations)

From a security perspective, we focus on the powers and boundaries of authorized parties, dust attacks, and other security issues and technical trade-offs encountered in the design of the protocol.

### 4.1 Authority and Transparency of Authorized Parties

A party that can freeze token units already exercises considerable administrative power over asset holders. A party that can burn or forcibly transfer token units has even greater power over the disposition of those assets.

As an interface standard, ERC-8527 cannot fundamentally constrain how permissions are allocated, how governance is structured, or how authorized parties behave in specific implementations. The protocol can, however, improve the transparency of these powers through standardized interfaces, making it easier for asset holders and higher-level applications to identify relevant permissions and their potential risks.

To this end, we introduce corresponding permission-query interfaces and also support standardized descriptions of freeze reasons and freezing permissions. This allows asset holders to understand not only who possesses the relevant powers, but also what those powers mean and why particular assets are frozen.

Through these standardized descriptions, wallets, other higher-level applications, and AI agents can better identify, interpret, and present this information, bringing greater transparency to the powers and rules involved in asset management.

**A protocol cannot replace governance, but it can make power more transparent.**

### 4.2 Dust Attacks

Assigning an individual serial to each token unit enhances asset expressiveness, but it also introduces security and engineering challenges arising from serial fragmentation.

An attacker may deliberately increase the number of slices held by a target account through numerous small transfers, raising the gas cost of subsequent asset operations and, in severe cases, potentially disrupting the normal circulation of assets.

In the security considerations, we discuss several representative attack patterns and corresponding countermeasures.

For ERC-20 tokens with unit-level serials, however, dust attacks and the resulting fragmentation are engineering and security challenges that must be taken seriously. While mechanisms such as defragmentation can mitigate these problems, finding a better balance between security, gas costs, user experience, and ecosystem compatibility remains an area for further exploration.

We hope to draw on the collective expertise of the community to explore more efficient, secure, and broadly applicable solutions.

These issues, along with other security considerations and technical trade-offs in the protocol design, are discussed in greater detail in the accompanying [Security Considerations](https://eips.ethereum.org/assets/eip-8527/security-considerations).

We welcome developers, security researchers, asset issuers, and other interested participants to join the discussion on the [Ethereum Magicians forum](https://ethereum-magicians.org/t/erc-8527-serial-numbered-erc-20-tokens/30519) and help refine and advance the protocol.

## 5. Conclusion and Outlook

From cryptocurrency to asset tokenization, on-chain tokens are carrying increasingly rich economic value and business semantics. We believe that giving each token unit an individual, traceable identity will provide new foundational capabilities for the representation, circulation, security, and management of digital assets.

ERC-8527 does not attempt to solve every asset tokenization problem at once. Instead, by preserving compatibility with the ERC-20 ecosystem and following a Minimal Core, Rich Extensions philosophy, it aims to provide a simple, general-purpose, and sustainably evolving protocol foundation for future asset innovation.

We hope ERC-8527 will become not only a token standard, but also an open asset protocol framework that the community collectively builds and continues to evolve.

**The core protocol defines the common foundation, extensions address evolving business requirements, and the community collectively shapes the boundaries of what the protocol can do.**

We look forward to welcoming more developers, asset issuers, security researchers, and other ecosystem participants to the discussion, implementation, and further development of ERC-8527 as we explore the possibilities of tokens with individual identities together.
