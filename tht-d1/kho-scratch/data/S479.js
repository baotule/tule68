makeLesson("S479", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Sách",
        1
      ],
      [
        "set",
        "Bạn",
        1
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "repeat",
        3,
        [
          [
            "push",
            "Trống",
            "Dãy"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Sách",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "Sách"
            ],
            3
          ]
        ]
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Bạn",
        [
          "-",
          3,
          [
            "var",
            "Bạn"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "item",
            [
              "var",
              "Sách"
            ],
            "Dãy"
          ],
          "Trống"
        ],
        [
          [
            "replace",
            [
              "var",
              "Sách"
            ],
            [
              "var",
              "Bạn"
            ],
            "Dãy"
          ],
          [
            "set",
            "Báo",
            "Mượn"
          ]
        ],
        [
          [
            "either",
            [
              "=",
              [
                "item",
                [
                  "var",
                  "Sách"
                ],
                "Dãy"
              ],
              [
                "var",
                "Bạn"
              ]
            ],
            [
              [
                "replace",
                [
                  "var",
                  "Sách"
                ],
                "Trống",
                "Dãy"
              ],
              [
                "set",
                "Báo",
                "Trả"
              ]
            ],
            [
              [
                "set",
                "Báo",
                "Không phải bạn giữ"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Sách",
    "Bạn",
    "Báo"
  ],
  "lists": {
    "Dãy": [
      "Trống",
      "Trống",
      "Trống"
    ]
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        2,
        3,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        1,
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Sách": 1,
    "Bạn": 2,
    "Báo": "Không phải bạn giữ",
    "list": "1,Trống,Trống"
  },
  "hint": "Bốn cuốn:Thêm sách D và một dòng giữ.",
  "positions": [
    [
      -165,
      -105
    ],
    [
      170,
      -105
    ],
    [
      -105,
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
    28,
    100,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm thẻ Sách chọn A/B/C (1/2/3); bấm thẻ Bạn chọn An/Bình (1/2). Bấm Cú để quét: sách trống thì ghi tên bạn, sách đang do chính bạn giữ thì trả, người khác giữ thì từ chối. Dãy lưu ba sách độc lập bằng số người giữ, không ghi đè người khác.",
    "call": "Cú tra được bạn đang giữ từng cuốn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Sách": 1,
          "Bạn": 2,
          "Báo": "Không phải bạn giữ",
          "list": "1,Trống,Trống"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Báo": "Trả",
          "list": "Trống,Trống,Trống"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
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
          "Sách": 2,
          "Báo": "Mượn",
          "list": "1,2,Trống"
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
          "Sách": 3,
          "list": "Trống,Trống,1"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      310,
      77,
      152,
      130
    ]
  }
});
