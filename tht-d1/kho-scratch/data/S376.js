makeLesson("S376", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Phòng",
        1
      ],
      [
        "set",
        "Sáng",
        "A"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "send",
        "Đổi"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Phòng",
        [
          "-",
          3,
          [
            "var",
            "Phòng"
          ]
        ]
      ],
      [
        "send",
        "Đổi"
      ],
      [
        "push",
        [
          "var",
          "Sáng"
        ],
        "Dãy"
      ]
    ],
    [
      0,
      [
        "receive",
        "Đổi"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Phòng"
          ],
          1
        ],
        [
          [
            "go",
            -90,
            -93
          ],
          [
            "set",
            "Sáng",
            "A"
          ]
        ],
        [
          [
            "go",
            90,
            -93
          ],
          [
            "set",
            "Sáng",
            "B"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Đổi"
      ],
      [
        "effect",
        "brightness",
        [
          "-",
          25,
          [
            "×",
            60,
            [
              "-",
              [
                "var",
                "Phòng"
              ],
              1
            ]
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Đổi"
      ],
      [
        "effect",
        "brightness",
        [
          "-",
          25,
          [
            "×",
            60,
            [
              "-",
              2,
              [
                "var",
                "Phòng"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Phòng",
    "Sáng"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        2
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Phòng",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Phòng": 2,
    "Sáng": "B",
    "list": "B,A,B",
    "x": 90,
    "otherBrightness": -35,
    "bookBrightness": 25
  },
  "hint": "Phòng thứ ba:Thử vòng A, B, C và chỉ sáng một đèn.",
  "positions": [
    [
      -165,
      -105
    ],
    [
      -90,
      -18
    ],
    [
      160,
      -100
    ],
    [
      90,
      -18
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    26,
    70,
    60
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Phòng A có đèn trái, phòng B có đèn phải. Bấm công tắc chuyển phòng: đèn cũ tắt, đèn phòng mới sáng, sổ ghi A/B luân phiên. Bạn nhỏ đi đúng phòng. Cờ xanh đặt lại A.",
    "call": "Dãy phòng sáng tối xen nhau",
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
          }
        ],
        "expect": {
          "Phòng": 2,
          "Sáng": "B",
          "list": "B,A,B",
          "x": 90,
          "otherBrightness": -35,
          "bookBrightness": 25
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "Phòng": 2,
          "Sáng": "B",
          "list": "B",
          "x": 90,
          "bookBrightness": 25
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
          }
        ],
        "expect": {
          "Phòng": 1,
          "Sáng": "A",
          "list": "B,A",
          "x": -90,
          "bookBrightness": -35
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      320,
      6,
      145,
      120
    ]
  },
  "varPositions": {
    "Phòng": [
      6,
      6
    ],
    "Sáng": [
      120,
      6
    ]
  }
});
