makeLesson("S423", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Kiểu",
        1
      ],
      [
        "set",
        "A",
        0
      ],
      [
        "set",
        "B",
        0
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Kiểu",
        [
          "-",
          3,
          [
            "var",
            "Kiểu"
          ]
        ]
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
      2,
      [
        "click"
      ],
      [
        "set",
        "A",
        [
          "-",
          1,
          [
            "var",
            "A"
          ]
        ]
      ],
      [
        "nextCostume"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "B",
        [
          "-",
          1,
          [
            "var",
            "B"
          ]
        ]
      ],
      [
        "nextCostume"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "either",
        [
          ">",
          [
            "+",
            [
              "var",
              "A"
            ],
            [
              "var",
              "B"
            ]
          ],
          [
            "-",
            2,
            [
              "var",
              "Kiểu"
            ]
          ]
        ],
        [
          [
            "effect",
            "brightness",
            55
          ]
        ],
        [
          [
            "effect",
            "brightness",
            -40
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "A",
    "B",
    "Kiểu"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        6,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "+",
          [
            "var",
            "A"
          ],
          [
            "var",
            "B"
          ]
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "A": 1,
    "B": 0,
    "Kiểu": 2,
    "otherBrightness": 55
  },
  "hint": "Công tắc thứ ba:Thử thêm nhánh song song.",
  "positions": [
    [
      -170,
      -110
    ],
    [
      0,
      70
    ],
    [
      -95,
      -30
    ],
    [
      95,
      -30
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    30,
    100,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm công tắc A/B để bật tắt độc lập. Bạn nhỏ đổi Kiểu=1 nối tiếp, Kiểu=2 song song. Bấm Đèn kiểm tra: nối tiếp cần cả hai bật, song song chỉ cần một. Đèn sáng thật (hiệu ứng độ sáng) nếu có đường kín.",
    "call": "Liệt kê trường hợp chỉ một cách mắc sáng",
    "alt": 4,
    "gestures": [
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
            "actor": 1
          }
        ],
        "expect": {
          "A": 1,
          "B": 0,
          "Kiểu": 2,
          "otherBrightness": 55
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "A": 1,
          "B": 0,
          "Kiểu": 1,
          "otherBrightness": -40
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "A": 1,
          "B": 1,
          "Kiểu": 1,
          "otherBrightness": 55
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "A": 0,
          "B": 0,
          "Kiểu": 2,
          "otherBrightness": -40
        }
      }
    ]
  }
});
