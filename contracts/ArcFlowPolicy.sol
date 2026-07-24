// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title ArcFlowPolicy
/// @notice On-chain guardrails for ArcFlow's autonomous payment agent.
/// Stores spending policy, approval thresholds, and a log of executed
/// payments so every AI-initiated transfer is auditable on Arc.
/// @dev This is a starting scaffold for the hackathon build — it is not
/// audited. Extend with reentrancy guards, access control (Ownable),
/// and real USDC transfer logic before any mainnet use.
contract ArcFlowPolicy {
    address public owner;
    address public agent; // the wallet ArcFlow's AI executes payments from

    uint256 public autoApproveUnder;   // e.g. 500e6 (USDC has 6 decimals)
    uint256 public requireApprovalAbove;
    uint256 public maxDailySpend;
    uint256 public reserveFloor;

    mapping(address => bool) public allowedVendors;

    struct PaymentRecord {
        address vendor;
        uint256 amount;
        uint256 timestamp;
        bool wasAutoApproved;
        string reason;
    }

    PaymentRecord[] public history;

    event PolicyUpdated(uint256 autoApproveUnder, uint256 requireApprovalAbove, uint256 maxDailySpend, uint256 reserveFloor);
    event VendorAllowed(address indexed vendor, bool allowed);
    event PaymentExecuted(address indexed vendor, uint256 amount, bool wasAutoApproved, string reason);

    modifier onlyOwner() {
        require(msg.sender == owner, "not owner");
        _;
    }

    modifier onlyAgent() {
        require(msg.sender == agent, "not agent");
        _;
    }

    constructor(address _agent) {
        owner = msg.sender;
        agent = _agent;
        autoApproveUnder = 500e6;
        requireApprovalAbove = 1000e6;
        maxDailySpend = 5000e6;
        reserveFloor = 5000e6;
    }

    function setPolicy(
        uint256 _autoApproveUnder,
        uint256 _requireApprovalAbove,
        uint256 _maxDailySpend,
        uint256 _reserveFloor
    ) external onlyOwner {
        autoApproveUnder = _autoApproveUnder;
        requireApprovalAbove = _requireApprovalAbove;
        maxDailySpend = _maxDailySpend;
        reserveFloor = _reserveFloor;
        emit PolicyUpdated(_autoApproveUnder, _requireApprovalAbove, _maxDailySpend, _reserveFloor);
    }

    function setVendorAllowed(address vendor, bool allowed) external onlyOwner {
        allowedVendors[vendor] = allowed;
        emit VendorAllowed(vendor, allowed);
    }

    /// @notice Records a payment decision made by the AI agent. In the full
    /// build this is called after the actual USDC transfer (via Circle
    /// Gateway / Arc) succeeds, so the chain always reflects reality.
    function recordPayment(
        address vendor,
        uint256 amount,
        bool wasAutoApproved,
        string calldata reason
    ) external onlyAgent {
        require(allowedVendors[vendor], "vendor not allowed");
        if (!wasAutoApproved) {
            require(amount <= requireApprovalAbove || wasAutoApproved, "needs manual approval");
        }
        history.push(PaymentRecord(vendor, amount, block.timestamp, wasAutoApproved, reason));
        emit PaymentExecuted(vendor, amount, wasAutoApproved, reason);
    }

    function historyLength() external view returns (uint256) {
        return history.length;
    }
}
