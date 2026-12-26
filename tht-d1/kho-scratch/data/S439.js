makeLesson("S439", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Điện",
        0
      ],
      [
        "set",
        "Vạch",
        8
      ],
      [
        "send",
        "Xóa"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Điện",
        [
          "mod",
          [
            "+",
            [
              "var",
              "Điện"
            ],
            4
          ],
          20
        ]
      ],
      [
        "nextCostume"
      ],
      [
        "send",
        "Xóa"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Vạch",
        [
          "-",
          20,
          [
            "var",
            "Vạch"
          ]
        ]
      ],
      [
        "nextCostume"
      ],
      [
        "send",
        "Xóa"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      1,
      [
        "receive",
        "Xóa"
      ],
      [
        "effect",
        "brightness",
        [
          "×",
          3,
          [
            "var",
            "Điện"
          ]
        ]
      ],
      [
        "set",
        "Dưới",
        0
      ],
      [
        "set",
        "Vượt",
        0
      ],
      [
        "set",
        "Tiền thấp",
        0
      ],
      [
        "set",
        "Tiền cao",
        0
      ],
      [
        "set",
        "Tổng",
        0
      ],
      [
        "set",
        "Đã tính",
        0
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Dưới",
        [
          "var",
          "Điện"
        ]
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Điện"
          ],
          [
            "var",
            "Vạch"
          ]
        ],
        [
          [
            "set",
            "Dưới",
            [
              "var",
              "Vạch"
            ]
          ]
        ]
      ],
      [
        "set",
        "Vượt",
        [
          "-",
          [
            "var",
            "Điện"
          ],
          [
            "var",
            "Dưới"
          ]
        ]
      ],
      [
        "set",
        "Tiền thấp",
        [
          "×",
          2,
          [
            "var",
            "Dưới"
          ]
        ]
      ],
      [
        "set",
        "Tiền cao",
        [
          "×",
          3,
          [
            "var",
            "Vượt"
          ]
        ]
      ],
      [
        "set",
        "Tổng",
        [
          "+",
          [
            "var",
            "Tiền thấp"
          ],
          [
            "var",
            "Tiền cao"
          ]
        ]
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "push",
        [
          "join",
          "Thấp: ",
          [
            "var",
            "Tiền thấp"
          ]
        ],
        "Dãy"
      ],
      [
        "push",
        [
          "join",
          "Cao: ",
          [
            "var",
            "Tiền cao"
          ]
        ],
        "Dãy"
      ],
      [
        "push",
        [
          "join",
          "Tổng: ",
          [
            "var",
            "Tổng"
          ]
        ],
        "Dãy"
      ],
      [
        "set",
        "Đã tính",
        1
      ]
    ]
  ],
  "vars": [
    "Điện",
    "Dưới",
    "Vượt",
    "Tiền thấp",
    "Tiền cao",
    "Tổng",
    "Vạch",
    "Đã tính"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Đã tính"
  ],
  "bugs": [
    {
      "path": [
        6,
        6
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Tiền cao",
        [
          "×",
          2,
          [
            "var",
            "Vượt"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Điện": 12,
    "Dưới": 8,
    "Vượt": 4,
    "Tiền thấp": 16,
    "Tiền cao": 12,
    "Tổng": 28,
    "list": "Thấp: 16,Cao: 12,Tổng: 28",
    "otherBrightness": 36
  },
  "hint": "Giá ba bậc:Thêm ngưỡng 16, phần vượt thứ hai.",
  "positions": [
    [
      -165,
      -110
    ],
    [
      160,
      -80
    ],
    [
      -140,
      15
    ],
    [
      0,
      -100
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    36,
    100,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Công tắc quay mức 0/4/8/12/16 kWh. Bấm thẻ đổi ngưỡng 8 hoặc 12; giá minh họa 2 nghìn/kWh dưới ngưỡng, 3 nghìn phần vượt. Bấm Bạn nhỏ lập hóa đơn, ghi hai dòng tiền riêng và tổng. Đèn sáng theo mức dùng. Hóa đơn cũ được xóa khi đổi mức.",
    "call": "Hóa đơn ghi tiền từng phần",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Điện": 12,
          "Dưới": 8,
          "Vượt": 4,
          "Tiền thấp": 16,
          "Tiền cao": 12,
          "Tổng": 28,
          "list": "Thấp: 16,Cao: 12,Tổng: 28",
          "otherBrightness": 36
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Điện": 8,
          "Dưới": 8,
          "Vượt": 0,
          "Tổng": 16
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Điện": 12,
          "Vạch": 12,
          "Dưới": 12,
          "Vượt": 0,
          "Tổng": 24
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "Điện": 0,
          "Tổng": 0,
          "list": "Thấp: 0,Cao: 0,Tổng: 0"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Điện": 8,
          "Đã tính": 0,
          "list": ""
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      300,
      79,
      166,
      116
    ]
  },
  "varPositions": {
    "Điện": [
      6,
      6
    ],
    "Dưới": [
      145,
      6
    ],
    "Vượt": [
      285,
      6
    ],
    "Tiền thấp": [
      6,
      34
    ],
    "Tiền cao": [
      145,
      34
    ],
    "Tổng": [
      285,
      34
    ],
    "Vạch": [
      6,
      62
    ]
  },
  "printCompact": true
});
