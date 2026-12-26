makeLesson("S073", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -140,
        -65
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        140,
        -55
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "send",
        "Ga"
      ]
    ],
    [
      1,
      [
        "receive",
        "Ga"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "set",
        "Cửa",
        1
      ],
      [
        "send",
        "Mở"
      ],
      [
        "push",
        "Mở",
        "Dãy"
      ],
      [
        "send",
        "Xuống"
      ],
      [
        "push",
        "Xuống",
        "Dãy"
      ],
      [
        "send",
        "Lên"
      ],
      [
        "push",
        "Lên",
        "Dãy"
      ],
      [
        "send",
        "Đóng"
      ],
      [
        "set",
        "Cửa",
        0
      ],
      [
        "push",
        "Đóng",
        "Dãy"
      ]
    ],
    [
      3,
      [
        "receive",
        "Xuống"
      ],
      [
        "go",
        140,
        -55
      ],
      [
        "glide",
        0.65,
        -20,
        -55
      ]
    ],
    [
      0,
      [
        "receive",
        "Lên"
      ],
      [
        "go",
        -140,
        -65
      ],
      [
        "glide",
        0.65,
        140,
        -65
      ]
    ],
    [
      4,
      [
        "receive",
        "Mở"
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      4,
      [
        "receive",
        "Đóng"
      ],
      [
        "wear",
        "Một"
      ]
    ]
  ],
  "vars": [
    "Cửa"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        6
      ],
      "kind": "variable",
      "wrong": [
        "together",
        "Xuống"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Cửa": 1,
    "list": "Mở",
    "fifthWear": 2,
    "x": -140
  },
  "hint": "Ga đông:Thử thêm khách thứ hai.",
  "positions": [
    [
      -140,
      -65
    ],
    [
      140,
      0
    ],
    [
      0,
      -130
    ],
    [
      140,
      -55
    ],
    [
      140,
      80
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    30,
    100,
    100,
    100
  ],
  "layers": [
    4,
    2,
    4,
    5,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Vé để chạy một lượt. Xe mở cửa trước, khách cũ xuống đến x=-20, rồi Bạn nhỏ lên đến x=140; sau khi cả hai di chuyển xong xe đóng cửa. Nhật ký ghi đúng thứ tự. Chờ lượt kết thúc rồi bấm lại.",
    "call": "Ga tiễn đúng người vừa lên",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 0.28
          }
        ],
        "expect": {
          "Cửa": 1,
          "list": "Mở",
          "fifthWear": 2,
          "x": -140
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Cửa": 0,
          "list": "Mở,Xuống,Lên,Đóng",
          "x": 140,
          "fourthX": -20,
          "fifthWear": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 2.5
          },
          {
            "actor": 2
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Cửa": 0,
          "list": "Mở,Xuống,Lên,Đóng",
          "x": 140,
          "fourthX": -20
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      150,
      115
    ]
  },
  "varPositions": {
    "Cửa": [
      175,
      6
    ]
  }
});
